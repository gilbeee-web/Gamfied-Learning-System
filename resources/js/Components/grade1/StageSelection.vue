<template>

    <div class="w-full z-50" v-if="isGeometryShape_selection">
        <div class="w-full h-full flex justify-center items-center">

            <div 
                v-for="(stage, index) in geometryStageProgress" :key="stage.lesson_id"
                class="flex items-center"
            >

                <!-- Add line before stage (except first one) -->
                <img
                    v-if="index > 0"
                    :src="geometryStageProgress[index - 1].status ==='completed' ? stageLine_unlocked : stageLine_locked" 
                    alt=""
                    class="object-contain w-20 lg:w-25 h-auto -mx-1 lg:-mx-2"
                >


                <img 
                    :src="
                        stage.isUnlocked && stage.status === 'completed'
                        ? stage.stage_img_completed
                        : stage.isUnlocked
                            ? stage.stage_img_unlocked
                            : stage.stage_img_locked
                    "  
                    :alt="stage.stage_name"
                    :class="[
                        'object-contain w-30 lg:w-50 h-auto transition-transform duration-200',
                        stage.isUnlocked ? 'cursor-pointer hover:scale-110' : null,
                        highlightedStage === stage.lesson_id ? 'zoom-animation' : null
                    ]"
                    @click="handleStageSelection(stage)"
                >

            </div>
        </div>
    </div>


    <div class="w-full z-50" v-if="isNumberOperation_selection">
        <div class="w-full flex justify-center items-center">

            <div 
                v-for="(stage, index) in numberOperationsProgress" :key="stage.lesson_id"
                class="flex items-center"
            >

                <!-- Add line before stage (except first one) -->
                <img
                    v-if="index > 0"
                    :src="numberOperationsProgress[index - 1].status ==='completed' ? stageLine_unlocked : stageLine_locked" 
                    alt=""
                    class="object-contain w-20 lg:w-25 h-auto -mx-1 lg:-mx-2"
                >


                <img 
                    :src="
                        stage.isUnlocked && stage.status === 'completed'
                        ? stage.stage_img_completed
                        : stage.isUnlocked
                            ? stage.stage_img_unlocked
                            : stage.stage_img_locked
                    "  
                    :alt="stage.stage_name"
                    :class="[
                        'object-contain w-30 lg:w-50 h-auto transition-transform duration-200',
                        stage.isUnlocked ? 'cursor-pointer hover:scale-110' : null,
                        highlightedStage === stage.lesson_id ? 'zoom-animation' : null
                    ]"
                    @click="handleStageSelection(stage)"
                >

            </div>
        </div>
    </div>
</template>

<script setup>
    import { ref,defineProps, defineEmits, onMounted } from 'vue';

    const stageLine_locked = '/images/common/stage-selection/line-locked.png';
    const vstageLine_locked = '/images/common/stage-selection/vline-locked.png';
    const stageLine_unlocked = '/images/common/stage-selection/line-unlocked.png';
   

    const props = defineProps({
        category: String,
        lesson_progress: {type:Array, default:()=>[]}
    });


    const geometryShapes_stages = ref([
        {
            lesson_id: 1,
            stage_name: 'two-dimensional-shapes',
            category: 'geometryMeasurement',
            stage_img_unlocked: '/images/common/stage-selection/geometry-shapes/shapes-unlocked.png',
            stage_img_locked: '/images/common/stage-selection/geometry-shapes/shapes-locked.png',
            stage_img_completed: '/images/common/stage-selection/geometry-shapes/shapes-completed.png'
        },
        {
            lesson_id: 2,
            stage_name: 'time-hour',
            category: 'geometryMeasurement',
            stage_img_unlocked: '/images/common/stage-selection/geometry-shapes/time-unlocked.png',
            stage_img_locked: '/images/common/stage-selection/geometry-shapes/time-locked.png',
            stage_img_completed: '/images/common/stage-selection/geometry-shapes/time-completed.png'
        },
        {
            lesson_id: 3,
            stage_name: 'pattern',
            category: 'geometryMeasurement',
            stage_img_unlocked: '/images/common/stage-selection/geometry-shapes/pattern-unlocked.png',
            stage_img_locked: '/images/common/stage-selection/geometry-shapes/pattern-locked.png',
            stage_img_completed: '/images/common/stage-selection/geometry-shapes/pattern-completed.png'
        },
    ]);
    
    
    const numberOperation_stages = ref([
        {
            lesson_id: 4,
            stage_name: 'addition-up-to-twenty',
            category: 'numberOperation',
            stage_img_unlocked: '/images/common/stage-selection/number-operations/addition-unlocked.png',
            stage_img_locked: '/images/common/stage-selection/number-operations/addition-locked.png',
            stage_img_completed: '/images/common/stage-selection/number-operations/addition-completed.png'
        },
        {
            lesson_id: 5,
            stage_name: 'place-value-to-tens',
            category: 'numberOperation',
            stage_img_unlocked: '/images/common/stage-selection/number-operations/placevalue-unlocked.png',
            stage_img_locked: '/images/common/stage-selection/number-operations/placevalue-locked.png',
            stage_img_completed: '/images/common/stage-selection/number-operations/placevalue-completed.png'
        },
        {
            lesson_id: 6,
            stage_name: 'subtraction-up-to-twenty',
            category: 'numberOperation',
            stage_img_unlocked: '/images/common/stage-selection/number-operations/subtraction-unlocked.png',
            stage_img_locked: '/images/common/stage-selection/number-operations/subtraction-locked.png',
            stage_img_completed: '/images/common/stage-selection/number-operations/subtraction-completed.png'
        }
    ]);

    const geometryStageProgress = ref([]);
    const numberOperationsProgress = ref([]);
    const progressMap = ref({});
    const progress = ref([]);


    function buildProgressMap(){
        if(props.lesson_progress && props.lesson_progress.length){

            progressMap.value = {};
            progress.value = props.lesson_progress;

            // compile the lesson id with status ex. {lesson_id: 1, status:completed}
            for (let i = 0; i < progress.value.length; i++) {
                let item = progress.value[i];
                progressMap.value[item.lesson_id] = item.status;
            }
            console.log("Progress Map: ", progressMap.value);
        }
    }


    function buildStageDisplay(stageData, stageProgress){
        stageProgress.value = [];

        for(let i = 0; i < stageData.value.length; i++){
            
            let stage = stageData.value[i];
            const status = ref("not_started"); //initial status
            
            if(progressMap.value[stage.lesson_id]){
                status.value = progressMap.value[stage.lesson_id];
            }

            const isUnlocked = ref(false);

            if(i === 0){
                isUnlocked.value = true; //first stage always unlocked
            }else{
                if(stageProgress.value[i - 1].status === 'completed'){
                    isUnlocked.value = true; // unlocked if previous stage completed
                }
            }

            stageProgress.value.push({
                lesson_id: stage.lesson_id,
                stage_name: stage.stage_name,
                stage_category: stage.category,
                stage_img_unlocked: stage.stage_img_unlocked,
                stage_img_locked: stage.stage_img_locked,
                stage_img_completed: stage.stage_img_completed,
                status: status.value,
                isUnlocked: isUnlocked.value
            });
        }
    }


    const isGeometryShape_selection = ref(false);
    const isNumberOperation_selection = ref(false);
    onMounted(()=>{
        buildProgressMap();

        if(props.category === 'geometryMeasurement'){
            // getGeometryStageProgress();
            buildStageDisplay(geometryShapes_stages,geometryStageProgress);

            console.log("Geometry Stages: ", geometryStageProgress.value);
            isGeometryShape_selection.value = true;
        }else{
            buildStageDisplay(numberOperation_stages,numberOperationsProgress);
            console.log("NumberOperations Stages: ", numberOperationsProgress.value);
            isNumberOperation_selection.value = true;
        }
    });
    

    function getCurrentStages() {
        if (isGeometryShape_selection.value) {
            return geometryStageProgress.value;
        } else {
            return numberOperationsProgress.value;
        }
    }

    const highlightedStage = ref(null);
    const emit = defineEmits(['stage-select']);

    
    const handleStageSelection = (stage) =>{

        console.log("Emitting stage:", stage.stage_name);
        console.log("Emitting Status: ", stage.status);
        console.log("Emitting category: ", stage.stage_category);

        if(stage.status === 'not_started' && !stage.isUnlocked){
            
            const stages = getCurrentStages();
            const firstAvailable = stages.find(
                stage => stage.isUnlocked && stage.status !== 'completed'
            );

            if (firstAvailable) {
                highlightedStage.value = firstAvailable.lesson_id;

                // Remove highlight after a delay
                setTimeout(() => {
                    highlightedStage.value = null;
                }, 1000);
                return;
            }
        }

        emit('stage-select', stage.stage_name,stage.status, stage.stage_category);        
    }

    



</script>

<style scoped>
    @keyframes zoomInOut {
    0%, 100% {
        transform: scale(1);
    }
    50% {
        transform: scale(1.2);
    }
    }

    .zoom-animation {
        animation: zoomInOut .5s ease-in-out;
    }

</style>