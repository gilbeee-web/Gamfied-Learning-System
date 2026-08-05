<template>
    <StageLayout
        :background="numberOperations_bg" 
        :avatar="props.profile_pic" :username="props.username" 
        :totalStar="props.totalStar"
        :mode="mode"
        :isInstruction="true"
        @clickMenu="handlePauseDisplay('pause')"
        @clickMode="switchMode"
    >

        <div class="absolute right-5" v-if="isReadyToSkip">
            <button @click="skipInstruction" class="cursor-pointer">
                <img :src="skipBtn" alt="" class="object-contain w-10 lg:w-20 h-auto">
            </button>
        </div>


        <div class="h-full w-full flex flex-col mt-5 md:mt-5 lg:mt-10">

            <!-- Main Content -->
            <div class="flex-1 flex">

                <!-- Scene section -->

                <!-- Scene 1: intro -->
                <div 
                    class="flex-1 flex justify-center" 
                    v-if="currentScene === 'intro' && !highlightNpc"
                >
                    <div class="flex justify-center" v-if="lineIndex >=1">
                        <img 
                            :src="logo[lineIndex -1].img" 
                            :alt="logo[lineIndex -1].id" 
                            class="object-contain w-95 lg:w-150 h-auto"
                        >
                    </div>
                </div>

                <!-- Scene 2: equal sharing -->
                <div 
                    class="flex-1 flex justify-center" 
                    v-if="currentScene === 'equalSharing' && !highlightNpc"
                >

                    <div class="flex justify-center" v-if="lineIndex === 0">
                        <img 
                            :src="logo[2].img" 
                            :alt="logo[2].id" 
                            class="object-contain w-95 lg:w-150 h-auto"
                        >
                    </div>

                    <div class="flex justify-center items-center" v-else>
                        <div class="w-full relative">

                            <img :src="container" alt="" class="w-[400px] lg:w-[700px] h-[170px] lg:h-[380px]">

                            <div class="absolute inset-0 flex flex-col gap-y-3 lg:gap-y-10 justify-center items-center">

                                <div class="flex justify-center items-center" v-if="lineIndex === 5">
                                    <img 
                                        :src="equalSharing_equation" 
                                        alt="equal sharing equation" 
                                        class="object-contain w-[150px] lg:w-[300px] h-auto"    
                                    >
                                </div>

                                <div class="flex flex-wrap justify-center items-center gap-2 px-3 max-w-[200px] lg:max-w-[400px]">
                                    <img
                                        v-for="(cookie, i) in cookies"
                                        :key="i"
                                        :src="cookie"
                                        alt="cookie"
                                        class="h-[20px] lg:h-[50px] w-auto"
                                        
                                        :class="{
                                            'animate-bounce': activeObjectIndex.includes(i),
                                            'animate-fade-out': fadingIndices.includes(i)
                                        }"
                                    />
                                </div>


                                <div class="flex justify-center items-center gap-x-15 lg:gap-x-20">

                                    <div
                                        v-for="(plate, i) in plates"
                                        :key="i"
                                        class="flex flex-col justify-center items-center gap-y-1 lg:gap-y-2"
                                    >
                                        <div>
                                            <img
                                                :src="plate.currentImg"
                                                alt="plate"
                                                class="object-contain w-[50px] lg:w-[125px] h-auto"
                                            />
                                        </div>
                                        
                                        <div class="border-[3px] border-black px-2 lg:px-5 lg:py-1 bg-white rounded-md">
                                            <span class="text-xs lg:text-lg font-bold">{{ plate.name }}</span>
                                        </div>
                                    </div>

                                </div>

                               
                            </div>
                        </div>

                    </div>



                </div>


                <!-- Scene 3: repeated subtraction -->
                <div 
                    class="flex-1 flex justify-center" 
                    v-if="currentScene === 'repeatedSubtraction' && !highlightNpc"
                >

                    <div class="flex justify-center" v-if="lineIndex === 0">
                        <img 
                            :src="logo[3].img" 
                            :alt="logo[3].id" 
                            class="object-contain w-95 lg:w-150 h-auto"
                        >
                    </div>

                    <div class="flex flex-col gap-y-2 justify-center items-center" v-else>
                        <div class="w-full relative">

                            <img :src="container" alt="" class="w-[350px] lg:w-[700px] h-[140px] lg:h-[300px]">


                            

                            <div class="absolute inset-0 flex flex-col gap-y-5 lg:gap-y-10 justify-center items-center">

                                <div class="flex flex-wrap justify-center items-center gap-2 px-3">
                                    <img
                                        v-for="(cupcake, i) in cupcakes"
                                        :key="i"
                                        :src="cupcake"
                                        alt="cookie"
                                        class="h-[25px] lg:h-[70px] w-auto"
                                        
                                        :class="{
                                            'animate-bounce': activeObjectIndex.includes(i),
                                            'animate-fade-out': fadingIndices.includes(i)
                                        }"
                                    />
                                </div>


                                <div class="flex justify-center items-center gap-x-5 lg:gap-x-10">

                                    <div v-for="i in cnt" :key="i">
                                        <img 
                                            
                                            :src="cupcakeTray"
                                            class="object-contain w-[60px] lg:w-[120px] h-auto"
                                        />
                                    </div>
                                </div>

                               
                            </div>
                        </div>

                        <div class="w-full flex justify-center items-center" v-if="lineIndex >= 2 && cnt >= 1">
                            
                            <img 
                                v-if="lineIndex === 6"
                                :src="repeatedSubtraction_equation[4]" 
                                alt="equal sharing equation" 
                                class="object-contain w-[150px] lg:w-[300px] h-auto"    
                            >
                            

                            <img 
                                v-else
                                :src="repeatedSubtraction_equation[cnt -1]" 
                                alt="equal sharing equation" 
                                class="object-contain w-[150px] lg:w-[300px] h-auto"    
                            >
                            
                        </div>

                    </div>



                </div>



                <!-- NPC positions -->
                <div class="flex justify-end mr-3 lg:mr-5" v-if="!highlightNpc">
                    <img :src="npc_ana_speaking" alt="NPC" class="object-contain w-42 lg:w-97 h-auto" v-if="isSpeaking"/>
                    <img :src="npc_ana" alt="NPC" class="object-contain w-42 lg:w-97 h-auto" v-else/>
                </div>

                <div class="w-full flex justify-center mr-3 lg:mr-5" v-else>
                    <img :src="npc_ana_speaking" alt="NPC" class="object-contain w-42 tab:w-90 lg:w-97 h-auto" v-if="isSpeaking"/>
                    <img :src="npc_ana" alt="NPC" class="object-contain w-42 lg:w-97 tab:w-103 tab:max-w-90 h-auto" v-else/>
                </div>
            </div>

            <!-- Chat bar: sticks to bottom of viewport when scrolling -->
            <div class="shrink-0">
                <DialogueContainer :dialogue="text" :isInstruction="true" @clickNext="onNext" @clickReplay="replayLine"/>
            </div>
        </div>

        <div class="absolute top-5 w-full h-full flex justify-center items-center" v-if="isPauseStage">
            <PauseContainer 
                @clickResume="handlePauseDisplay('resume')" 
                @clickExit="exit"
                @update:sfxVolume="setSfxVolume"
                :sfx-vol="currentSfxVol"
                :isMute="isMute"
                @toggleMute="toggleMuteBgm"
            />
        </div>


        <div v-if="isLoading">
            <LoadingContainer :status="loadingStatus"/>
        </div>

        <div v-if="isStagePartComplete">
            <NextStagePartModal 
                :stage_part="'instruction'" 
                @clickNextStagePart="handleNextStagePart"
                :npc_display="npc_ana"
            />
        </div>

    </StageLayout>
</template>

<script setup>
    import { computed, onMounted, ref, watch,nextTick } from 'vue';
    import { useI18n } from 'vue-i18n';
    import { router } from '@inertiajs/vue3';
    import { route } from 'ziggy-js';
    import StageLayout from '../../../../Layouts/StageLayout.vue';
    import DialogueContainer from '../../../container/DialogueContainer.vue';
    import useStageForm from '../../../../Composables/useStageForm';
    import PauseContainer from '../../../container/PauseContainer.vue';
    import { useAudioPlayer } from '../../../../Composables/useAudioPlayer';
    import { useTypewriter } from '../../../../Composables/useTypeWriter';
    import { useLineAwait } from '../../../../Composables/useLineAwait';
    import { useScriptNavigator } from '../../../../Composables/useScriptNavigator';
    import LoadingContainer from '../../../container/LoadingContainer.vue';
    import Swal from 'sweetalert2';
    import NextStagePartModal from '../../../container/NextStagePartModal.vue';


    const props = defineProps({
        isInstructionEnd: {type: Boolean, default: false},
        profile_pic: String,
        username: String,
        totalStar: Number,
        stageStatus: String
    });

    const emit = defineEmits(['updateisIntructionEnd', 'skipInstruction']);


    //images section: 
    const numberOperations_bg = '/images/common/backgrounds/number-operations-bg.png';
    const npc_ana = '/images/common/npc/ana-explaining.png';
    const npc_ana_speaking = '/images/common/npc/ana-gif.gif';
    const skipBtn = '/images/common/buttons/nextStageBtn.png';
    const container = '/images/grade2/lessons/division/container.png'; 


    const logo = [
        {
            id: "division-logo",
            img: "/images/grade2/lessons/division/logos/division.png"
        },
        {
            id: "division-property",
            img: "/images/grade2/lessons/division/logos/division-property.png"
        },
        {
            id: "equal-sharing",
            img: "/images/grade2/lessons/division/logos/equal-sharing.png"
        },
        {
            id: "repeated-subtraction",
            img: "/images/grade2/lessons/division/logos/repeated-subtraction.png"
        }
    ];


    const cookies = ref([
        '/images/grade2/lessons/division/equal-sharing/cookies.png',
        '/images/grade2/lessons/division/equal-sharing/cookies.png',
        '/images/grade2/lessons/division/equal-sharing/cookies.png',
        '/images/grade2/lessons/division/equal-sharing/cookies.png',
        '/images/grade2/lessons/division/equal-sharing/cookies.png',
        '/images/grade2/lessons/division/equal-sharing/cookies.png',
        '/images/grade2/lessons/division/equal-sharing/cookies.png',
        '/images/grade2/lessons/division/equal-sharing/cookies.png',
        '/images/grade2/lessons/division/equal-sharing/cookies.png',
        '/images/grade2/lessons/division/equal-sharing/cookies.png',
        '/images/grade2/lessons/division/equal-sharing/cookies.png',
        '/images/grade2/lessons/division/equal-sharing/cookies.png',
    ]);


    const plates = ref([
        {
            id: 1,
            name: "Marlo",
            img: '/images/grade2/lessons/division/equal-sharing/empty-plate.png',
            img_animate: '/images/grade2/lessons/division/equal-sharing/plate-cookies-4.png',
            currentImg: '/images/grade2/lessons/division/equal-sharing/empty-plate.png' // initially empty
        },
        {
            id: 2,
            name: "Karlo",
            img: '/images/grade2/lessons/division/equal-sharing/empty-plate.png',
            img_animate: '/images/grade2/lessons/division/equal-sharing/plate-cookies-4.png',
            currentImg: '/images/grade2/lessons/division/equal-sharing/empty-plate.png'
        },
        {
            id: 3,
            name: "Kiyo",
            img: '/images/grade2/lessons/division/equal-sharing/empty-plate.png',
            img_animate: '/images/grade2/lessons/division/equal-sharing/plate-cookies-4.png',
            currentImg: '/images/grade2/lessons/division/equal-sharing/empty-plate.png'
        }
    ]);

    const equalSharing_equation = '/images/grade2/lessons/division/equal-sharing/equation.png';


    const cupcakes = ref(
        Array(20).fill('/images/grade2/lessons/division/repeated-subtraction/cupcakes.png')
    );

    const cupcakeTray = '/images/grade2/lessons/division/repeated-subtraction/cupcakes-tray.png';

    const repeatedSubtraction_equation = [
        '/images/grade2/lessons/division/repeated-subtraction/equation-1.png',
        '/images/grade2/lessons/division/repeated-subtraction/equation-2.png',
        '/images/grade2/lessons/division/repeated-subtraction/equation-3.png',
        '/images/grade2/lessons/division/repeated-subtraction/equation-4.png',
        '/images/grade2/lessons/division/repeated-subtraction/equation-5.png',
    ]

    




    //local variable section:
    const isPauseStage = ref(false);
    const lesson_id = 9;
    const star_earned = 0;
    const status = ref("instruction_start");
    const {saveLessonProgress, getInstructionProgress, saveInstructionProgress} = useStageForm();


    //getting script variable
    const { t,tm,te } = useI18n();
    const SCRIPT_KEY = 'grade2.numberOperation.stage2';
    const script = tm(SCRIPT_KEY);

    console.log("script: ", script);

    // Define global scene order 
    const sceneOrder = ['intro','equalSharing','repeatedSubtraction'];

    const { 
        // state
        sceneIndex, blockIndex, lineIndex,
        currentScene, currentBlock, currentLine, lines, blocks,
        
        //actions
        next, resetScene 
    } = useScriptNavigator(script, sceneOrder);


    const { text, isTyping, isPaused, speed, play, pause, resume, skip, setSpeed } = useTypewriter(120); // typing effect
    const { load, playAudio, stopAudio,pauseAudio, isPlaying, onEndedOnce, audioEl,checkAudioEnd, isAudioEnded, currentSrc, setVolume } = useAudioPlayer();



    //speaking NPC section
    const isSpeaking = ref(false);
    watch(
        [isTyping, isPlaying, isPauseStage],
        ([typing, playing, paused]) => {
            if (paused) {
                // When the stage is paused, force isSpeaking to false
                isSpeaking.value = false;
            } 
            else if (typing || playing) {
                // If either typing or audio is active, mark as speaking
                isSpeaking.value = true;
            } 
            else {
                // Otherwise, both typing and playing are inactive
                isSpeaking.value = false;
            }
        },
        { immediate: true }
    ); 


    //setting volume section
    const currentSfxVol = ref(100);
    function setSfxVolume(sfxVol)
    {
        currentSfxVol.value = sfxVol;
        setVolume(currentSfxVol.value);
    }

    const isMute = ref(false);
    const toggleMuteBgm = () => {
        isMute.value = !isMute.value;
        window.bgm.muted = isMute.value;
    };

    const isStagePartComplete = ref(false);
    //function to save progress
    async function updateStage(){
        //saving progress
        if(props.stageStatus !== 'completed' && props.stageStatus !== 'instruction_done' && props.stageStatus !== 'interactivity_done'){
            status.value = "instruction_done";
            isLoading.value = true;
            loadingStatus.value = "Saving progress";
            console.log("Saving Student Progress...");

            try{
                await saveLessonProgress(lesson_id, star_earned, status.value);
            }catch(error){
                console.error("Error saving lesson progress:", error);
            }finally{
                isLoading.value = false;
                loadingStatus.value = "Exiting";
            }
        }
        isStagePartComplete.value = true;
    }

    function handleNextStagePart() {
        isStagePartComplete.value = false;
        emit('updateisIntructionEnd');
    }



    //switching mode section:
    const mode = ref('reading');
    async function switchMode(newMode) {

        if(newMode === mode.value){
            return;
        }

        autoRunId.value++;
        cancelPendingAuto?.();

        if(newMode === 'reading'){
            mode.value = 'reading';
            setSpeed(120);
            pauseAudio?.();
            return;
        }

        mode.value = 'auto';
        setSpeed(60);
        if (isPauseStage.value || !currentLine.value){
            return;
        }

        if(!isTyping.value && isAudioEnded){
            const {advanced} =  next(); // move to the next line

            if(!advanced){
                await updateStage();
            }
            return;
        }else{
            if(currentAudio.value !== currentSrc.value){
                load(currentAudio.value);
                await nextTick(); 
            }

            playAudio?.();
        }

        const token = ++autoRunId.value;
        startAutoAdvance(token);

    }

    //replay section:
    async function replayLine() {
        autoRunId.value++;
        cancelPendingAuto?.();


        
        play(currentText.value);
        runCues();


        if(currentAudio.value && mode.value === 'auto'){
            if(currentSrc.value !== currentAudio.value){
                load(currentAudio.value);
                await nextTick();
            }

            stopAudio();
            try{
                await playAudio();
            }catch(error){
                console.log("Error playing replay line");
            }
        }

        if(mode.value === 'auto' && !isPauseStage.value){
            const token = ++autoRunId.value;
            startAutoAdvance(token);
        }

    }

    //initialization of lines
    const lineObject = computed(() => {
        const raw = currentLine.value;

        // if string just return the plain string without audio
        if (typeof raw === 'string') {
            return { text: raw, audio: null };
        }
        
        //if object return the text and audio 
        if (raw && typeof raw === 'object') {
            return {
                text: raw.text || '',
                audio: raw.audio || null
            };
        }

        //else return empty and null value
        return { text: '', audio: null };
    });

    //variables to watch what to text to show and audio to play
    const currentText  = computed(() => lineObject.value.text);
    const currentAudio = computed(() => lineObject.value.audio);

    //function for watching the audio to end in order to perform auto mode
    const { waitForLineEnd, cancelPendingAuto } = 
        useLineAwait({ isTyping, currentAudio, isPlaying }, { onEndedOnce,safetyTimeoutMs: 1500 });


    const autoAdvanceTimeout = ref(null); // for the 3-second delay
    function cancelPendingAutoAdvance() {
        // cancel the waiting cleanup
        cancelPendingAuto?.();

        // cancel the timeout
        if (autoAdvanceTimeout.value) {
            clearTimeout(autoAdvanceTimeout.value);
            autoAdvanceTimeout.value = null;
        }
    }


    const highlightNpc = ref(false); 


     //visual cues like a scene pattern or controller
    function runCues() {
        const currScene = currentScene.value;
        const currBlock = currentBlock.value?.id ?? 'default';
        const li = lineIndex.value;

        // reset defaults
        highlightNpc.value = false;


        if(currScene === 'intro'){
            if(li === 0){
                highlightNpc.value = true;
            }
        }else if(currScene === 'equalSharing'){
            if(li === 3){
                //
                animateRemove(cookies, 4, true);
            }
        }else if(currScene === 'repeatedSubtraction'){
            if(li === 0){
                cnt.value = 0;
            }

            if(li >=2){

                if(li === 2 && cnt.value > 0){
                    cnt.value = 0;
                }

                animateRemove(cupcakes, 5);
            }
        }



        // console.log("Current Scene: ", currScene);
        // console.log("Current Block: ", currBlock);

    }


    //speak function
    function speak() {

        const line = currentText.value;
        const lineAudio = currentAudio.value;

        if (!line){
            stopAudio();
            return;
        }
          
        if(lineAudio && mode.value === 'auto'){
            load?.(lineAudio);
            playAudio?.();
        }else{
            stopAudio?.();
        }

        
        play(line); // from useTypewriter
       

        runCues();                        // update visuals for this (scene, block, line)
    }


    const autoRunId = ref(0); // variable to avoid double advance
    async function startAutoAdvance(myToken = ++autoRunId.value) { // function that sets the automatic mode like setting the next line to follow the previous immediately
        if(mode.value !== 'auto' || isPauseStage.value){
            return;
        }

        cancelPendingAutoAdvance(); // reset the pending

        await waitForLineEnd();

        //stop if anything changes (pause/next/etc.)
        if(myToken !== autoRunId.value || isPauseStage.value || mode.value !== 'auto'){
            return;
        }


        autoAdvanceTimeout.value = setTimeout(async ()=>{
            autoAdvanceTimeout.value = null;
            if(!isPauseStage.value){
                const {advanced} = next();

                if(!advanced){
                    await updateStage();
                }
            }
            
        }, 3000);
        
    }


    //watch variable to handle the changes of scene so it speak
    watch([sceneIndex, blockIndex, lineIndex], async () => {
        speak();  // if any index changes, re-speak and re-run cues

        if(mode.value === 'auto' && !isPauseStage.value){
            setSpeed(60);
            const token = ++autoRunId.value;
            startAutoAdvance(token);
        }else{
            setSpeed(120);
            autoRunId.value++; // invalidate any pending waits
            cancelPendingAuto();
        }

    });




    //nex function to chang scene index
    async function onNext() {

        

        if(isAnimateRemove.value){
            fastForwardAnimations();
            console.log("Fast forward");
        }else{
            console.log("It doesnt fast forward");
        }

        // if next and the mode is auto, next agad na line not double click
        if (mode.value === 'auto') {

            autoRunId.value++;  // invalidate any pending auto-advance
            cancelPendingAutoAdvance();

            if(isTyping.value){
                skip();
            }

            stopAudio?.();      // stop current audio right away

            const {advanced} =  next(); // move to the next line

            if(!advanced){
                await updateStage();
            }
            return;
        }

        if(isTyping.value){
            skip();
            stopAudio?.();
            return;
        }

        const {advanced} =  next(); // move to the next line
        if(!advanced){
            await updateStage();
        }
        
    }


    //animate section
    const activeObjectIndex = ref([]);
    const isCancelledAnimate = ref(false);
    const timeOutIds = ref([]);
    const pausedAtIndex = ref(null);
    // const currentArrayToAnimate = ref(null);
    // const currentArrayOptions = ref(null);


    function clearPendingTimeouts() {
        timeOutIds.value.forEach(id => clearTimeout(id));
        timeOutIds.value = [];
    }


  


    const fadingIndices = ref([]);
    const removeTimeouts = ref([]);
    const isAnimateRemove = ref(false);
    const cnt = ref(0);

    function animateRemove(array,numberToRemove, isBatch = false) {
        if (isAnimateRemove.value || array.value.length === 0) return;

        isAnimateRemove.value = true;

        const removeNextBatch = () => {
            if (array.value.length === 0) {
                // Done removing all cookies
                isAnimateRemove.value = false;
                return;
            }

            // Determine how many to remove (max 4)
            const removeCount = Math.min(numberToRemove, array.value.length);
            const startIndex = array.value.length - removeCount;
            const indicesToRemove = Array.from({ length: removeCount }, (_, i) => startIndex + i);

            // Animate the cookies
            activeObjectIndex.value = indicesToRemove;

            removeTimeouts.value.forEach(t => clearTimeout(t));
            removeTimeouts.value = [];

            // Fade out after 1s
            removeTimeouts.value.push(setTimeout(() => {
                fadingIndices.value = indicesToRemove;
            }, 1000));

            // Remove cookies and reset indices after 2s
            removeTimeouts.value.push(setTimeout(() => {

                array.value = array.value.slice(0, startIndex);
                activeObjectIndex.value = [];
                fadingIndices.value = [];

                if(currentScene.value === 'equalSharing'){
                    plates.value[cnt.value].currentImg = plates.value[cnt.value].img_animate;
                }
                

                // Move to next plate
                cnt.value++;

                if (!isBatch) {
                    isAnimateRemove.value = false;
                    return;
                }
                

                // Recursively remove the next batch
                removeNextBatch();
            }, 3000));
        };

        removeNextBatch();
    }




    function fastForwardAnimations() {
        // Stop & finalize cookie animation if active
        if (isAnimateRemove.value || (currentScene.value === 'repeatedSubtraction' && cupcakes.value.length > 0)) {

            // Clear all pending timeouts
            removeTimeouts.value.forEach(t => clearTimeout(t));
            removeTimeouts.value = [];

            // Clear cookie animation states
            activeObjectIndex.value = [];
            fadingIndices.value = [];

            if(currentScene.value === 'equalSharing'){
                // Remove all cookies
                cookies.value = [];

                // Fill all plates instantly
                plates.value.forEach(plate => {
                    plate.currentImg = plate.img_animate;
                });

                // Reset counters
                cnt.value = plates.value.length; // all plates are now filled
            }else if(currentScene.value === 'repeatedSubtraction'){

                console.log("Slice the cupcakes");
                // Remove the current batch of cupcakes
                //slice the first five
                const numberToRemove = 5;
                const removeCount = Math.min(numberToRemove, cupcakes.value.length);
                cupcakes.value = cupcakes.value.slice(0, cupcakes.value.length - removeCount);

                // Increment cnt so one more tray is shown
                cnt.value++;

            }
            
            // Reset the animation flag
            isAnimateRemove.value = false;
        }
    }
















    //pause function
    const handlePauseDisplay = (action) => {
        if(action === 'pause'){
            
            isPauseStage.value = true;

            // Invalidate any pending auto-advance BEFORE pausing audio
            autoRunId.value++;
            cancelPendingAuto(); // remove listeners if you saved one
            
            pause();
            pauseAudio();
           
            return;

        }else if(action === 'resume'){
            isPauseStage.value = false;
            window.bgm.volume = 0.1;

            if(isTyping.value){
                resume();
            }

        
            //check if the end of not or end of the audio to resume playing
            if(currentAudio.value && mode.value !== 'reading'){
                const el = audioEl?.value;
                if (!checkAudioEnd(el)) {
                    if (!isPlaying.value){
                        playAudio();
                    } 
                }
            }else{
                pauseAudio();
            }


            if(mode.value === 'auto'){
                const token = ++autoRunId.value;

                startAutoAdvance(token);
            }

        }
    }


    //exit function
    const isLoading = ref(false);
    const loadingStatus = ref("Exiting");
    const exitIcon = '/images/common/npc/exit-icon.png';
    const exit = async () => {

        const result = await Swal.fire({
            title: 'Exit the Game?',
            text: "Are you sure you want to leave now?",
            imageUrl: `${exitIcon}`,
            imageWidth: 150,
            imageHeight: 100,
            imageAlt: 'Exit game icon',
            showCancelButton: true,
            confirmButtonColor: '#ef4444',  // red for "exit"
            cancelButtonColor: '#6b7280',   // gray for "cancel"
            confirmButtonText: 'Yes, exit game',
            cancelButtonText: 'Stay',
        });

        if (!result.isConfirmed) {
            return;
        }

        isLoading.value = true;

        if(props.stageStatus !== 'completed' && props.stageStatus !== 'instruction_done' && props.stageStatus !== 'interactivity_done'){
            
            console.log("Saving Student Progress...");

            try{
                await saveInstructionProgress(lesson_id,sceneIndex.value,blockIndex.value, lineIndex.value);
            }catch(error){
                console.error("Error saving instruction progress:", error);
            }
        }
        
        setTimeout(()=>{
            isLoading.value = false;
            router.visit(route('student.index'));
        }, 3000);
    }



    //skip function
    const currentPage = 'instruction';
    const skipInstruction = () => {
        emit('skipInstruction', currentPage);
    }



    //initialize values
    const isReadyToSkip = ref(false);
    onMounted( async () => {

        console.log("Grade 2: Stage 2!");
        window.bgm.volume = 0.1;
        
        //if intruction is done -> skip
        if(props.stageStatus === 'instruction_done' || props.stageStatus === 'completed' || props.stageStatus === 'interactivity_done'){
            isReadyToSkip.value = true;
        }   


        //if not instruction done then fetch the data if there is currently progress in instruction
        if(props.stageStatus !== 'instruction_done' && props.stageStatus !== 'completed' && props.stageStatus !== 'interactivity_done'){
            const progress = await getInstructionProgress(lesson_id);

            if(progress && progress.line_index !== undefined){
                lineIndex.value = progress.line_index;
                sceneIndex.value = progress.scene_index;
                blockIndex.value = progress.block_index;
            }
        }

        console.log("Stage Status: ", props.stageStatus);
        
        // startAuto();
        speak(); 
       
    });

</script>


<style scoped>

    @keyframes fade-out {
    0% {
        opacity: 1;
        transform: scale(1);
    }
    100% {
        opacity: 0;
        transform: scale(0.5);
    }
    }

    .animate-fade-out {
    animation: fade-out 1s forwards;
    }


</style>