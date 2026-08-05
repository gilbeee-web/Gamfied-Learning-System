import { ref, computed, unref } from 'vue';

export function useScriptNavigator(script, sceneOrder) {

    const sceneIndex = ref(0); // which scene you’re in
    const blockIndex = ref(0); // which block (sub-scene) inside that scene
    const lineIndex  = ref(0); // which line of text inside that block
    // const isSceneEnd = ref(false); //flag to change mode

    //Scene References 
    const currentScene = computed(() => sceneOrder[sceneIndex.value]); // current scene name
    const sceneData = computed(() => script[currentScene.value]);  // scene data with that name

    //return blocks that contains the dialogue of the scene
    const blocks = computed(() => {
        if(!sceneData.value){
            return [];
        }

        const scene = sceneData.value; // get the scene data

        //check if there a custom order of the sub-scene
        if(!scene.order){
            return scene.blocks || [];
        }

        //if the scene have custom order followed that in array form
        const orderedBlocks = [];
        const allBlocks = scene.blocks || [];

        // for each id listed in "order"
        for (let i = 0; i < scene.order.length; i++) {
            const id = scene.order[i];

            // find the block that matches this id
            const found = allBlocks.find(b => b.id === id);

            // if found, push it into the ordered list
            if (found) {
                orderedBlocks.push(found);
            }
        }


        return orderedBlocks;
    });

    //Current block & lines
    const currentBlock = computed(() => blocks.value[blockIndex.value]);
    const lines = computed(() => currentBlock.value?.lines || []);  // get the lines
    const currentLine = computed(() => lines.value[lineIndex.value] ?? null); // get the actual line


    //The navigator (next)
    function next(){

        //First, try to go to the next line.
        if(lineIndex.value < lines.value.length - 1){
            lineIndex.value++;

            return{ advanced: 'line'}
        }

        //If no more lines → move to the next block (sub-scene)
        if(blockIndex.value < blocks.value.length - 1){
            blockIndex.value++;
            lineIndex.value = 0;

            return { advanced: 'block' };
        }

        //If no more scenes → you’ve reached the end
        if(sceneIndex.value < sceneOrder.length - 1){
            sceneIndex.value++;
            blockIndex.value = 0;
            lineIndex.value = 0;

            return { advanced: 'scene' };
        }

        return { advanced: null }; // end
    }


    function resetScene(index){
        sceneIndex.value = index;
        blockIndex.value = 0;
        lineIndex.value = 0;
    }


    return{
        // state
        sceneIndex, blockIndex, lineIndex,
        currentScene, currentBlock, currentLine, lines, blocks,

        //actions
        next, resetScene
    }



}