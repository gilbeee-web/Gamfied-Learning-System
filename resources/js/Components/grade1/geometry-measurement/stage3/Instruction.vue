<template>

    <StageLayout
        :background="geometryMeasurement_bg" 
        :avatar="props.profile_pic" :username="props.username" 
        :totalStar="props.totalStar"
        :mode="mode"
        :is-instruction="true"
        @click-menu="handlePauseDisplay('pause')"
        @clickMode="switchMode"
    >

        <div class="absolute lg:top-[-1rem] right-5" v-if="isReadyToSkip">
            <button @click="skipInstruction" class="cursor-pointer">
                <img :src="skipBtn" alt="" class="object-contain w-10 lg:w-15 h-auto">
            </button>
        </div>

        <div class="h-full w-full flex flex-col mt-5 md:mt-5 lg:mt-10">
            <!-- Main content fills the rest and can scroll -->
            <div class="flex-1 flex">

                <!-- Scene 1 -->
                <div 
                    class=" flex-1 flex justify-center" 
                    v-if="currentScene === 'intro' && !highlightNpc && isIntro"
                >
                    <div class="w-full flex justify-center">
                        <img :src="pattern_logo" alt="" class="object-contain w-80 lg:w-150 h-auto">
                    </div>
                </div>


                <!-- Scene 2 -->
                <div 
                    class=" flex-1 flex flex-col justify-center items-center" 
                    v-if="currentScene === 'intro' && !highlightNpc && !isIntro"
                >
                    <div class="">
                        <img :src="pattern_logo" alt="" class="object-contain w-30 lg:w-50 h-auto">
                    </div>

                    <div class=" relative w-full flex justify-center">
                        <img :src="demo_container" alt="" class="object-contain w-50 md:w-45 lg:w-100 h-auto">

                        <div class="absolute inset-0 flex justify-center items-center">
                            <img :src="pattern_demo" alt="" class="object-contain w-40 md:w-35 lg:w-60 h-auto">
                        </div>
                    </div>
                </div>


                 <!-- Scene 3 -->
                <div 
                    class=" flex-1 flex justify-center items-center" 
                    v-if="currentScene === 'firstPattern' && !highlightNpc && !isIntro"
                >

                    <div class="relative">
                        <img :src="demo_container" alt="" class="object-contain w-65 md:w-60 lg:w-150 h-auto">

                        <div class="absolute inset-0 w-full flex justify-center items-center">
                            <div class="w-full flex gap-x-3 justify-center">
                                <img 
                                    v-for="(shape, i) in firstPattern_image"
                                    :src="shape.img" 
                                    alt="" 
                                    class="object-contain w-15 md:w-10 lg:w-28 h-auto" 
                                    :class="{ 'animate-bounce': activePatternIndex === i }"
                                >
                            </div>
                        </div>
                    </div>

                   
                    
                </div>


                <!-- Scene 4 -->
                <div 
                    class=" flex-1 flex justify-center" 
                    v-if="currentScene === 'patternPiece' && currentBlock.id === 'intro' && !highlightNpc && !isIntro"
                >

                    <div class="relative">
                        <img :src="demo_container" alt="" class="object-contain w-65 md:w-60 lg:w-150 h-auto">

                        <div class="absolute inset-0 w-full flex justify-center">
                            <img :src="firstPatternPiece_demo[patternPieceIndex]" alt="" class="object-contain w-60 md:w-55 lg:w-130 h-auto">
                        </div>
                    </div>

                    
                </div>


                 <!-- Scene 5 -->
                <div 
                    class=" flex-1 flex flex-col justify-center items-center" 
                    v-if="currentScene === 'patternPiece' && currentBlock.id === 'patternPiece_demo' && !highlightNpc && !isIntro"
                >
                    <div class="relative">
                        <img :src="demo_container" alt="" class="object-contain w-65 md:w-65 lg:w-150 h-auto">
                        <div class="absolute inset-0 w-full flex justify-center">
                            <div class="w-full flex gap-x-3 justify-center" v-for="(group, g) in secondPatternPiece_image" v-if="lineIndex !== 3">
                                <img 
                                    v-for="(shape, i) in group.img"
                                    :src="shape.img" 
                                    alt="" 
                                    class="object-contain w-9 md:w-8 lg:w-20 h-auto" 
                                    :class="{ 'animate-bounce': g === patternPieceIndex && i === activePatternIndex }"
                                >
                            </div>

                            <img :src="secondpatternPiece_demo" alt="" class="object-contain w-70 md:w-55 lg:w-130 h-auto" v-else>

                        </div>
                    </div>
                    
                </div>


                 <!-- Scene 6 -->
                <div 
                    class=" flex-1 flex flex-col justify-center items-center" 
                    v-if="currentScene === 'prediction' && !highlightNpc && !isIntro"
                >
                   <div class="relative">
                        <img :src="demo_container" alt="" class="object-contain w-65 md:w-60 lg:w-150 h-auto">
                        <div class="absolute inset-0 w-full flex justify-center">
                            <div class="w-full flex gap-x-2 lg:gap-x-3 justify-center">
                                    <img 
                                        v-for="(shape, i) in thirdPattern_image"
                                        :src="shape.img" 
                                        alt="" 
                                        class="object-contain w-11 md:w-7 lg:w-20 h-auto" 
                                        :class="{ 'animate-bounce': activePatternIndex === i }"
                                        
                                    >
                                    <img :src="pattern_missing" alt="" class="object-contain w-11 md:w-7 lg:w-20 h-auto" v-if="lineIndex === 2">
                                    <img :src="thirdPattern_image[1].img" alt="" class="object-contain w-11 md:w-7 lg:w-20 h-auto" v-if="lineIndex === 3">
                            </div>
                        </div>

                    </div>
                  
                </div>



                <!-- NPC positions -->
                <div class="flex justify-end mr-3 lg:mr-5" v-if="!highlightNpc">
                    <img :src="npc_joseph_speaking" alt="NPC" class="object-contain w-40 md:w-37 lg:w-85 h-auto" v-if="isSpeaking"/>
                    <img :src="npc_joseph" alt="NPC" class="object-contain w-40 md:w-37 lg:w-85 h-auto" v-else/>
                </div>

                <div class="w-full flex justify-center mr-3 lg:mr-5" v-else>
                    <img :src="npc_joseph_speaking" alt="NPC" class="object-contain w-40 md:w-37 tab:w-90 lg:w-85 h-auto" v-if="isSpeaking"/>
                    <img :src="npc_joseph" alt="NPC" class="object-contain w-40 md:w-37 lg:w-85 tab:w-103 tab:max-w-90 h-auto" v-else/>
                </div>
            </div>

            <!-- Chat bar: sticks to bottom of viewport when scrolling -->
            <div class="shrink-0">
                <DialogueContainer :dialogue="text" :is-instruction="true" @click-next="onNext" @clickReplay="replayLine"/>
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
            />
        </div>


    </StageLayout>

</template>
<script setup>
    import StageLayout from '../../../../Layouts/StageLayout.vue';
    import { onMounted, ref, watch,computed, defineProps,defineEmits, nextTick } from 'vue';
    import DialogueContainer from '../../../container/DialogueContainer.vue';
    import { useI18n } from "vue-i18n";
    import { useTypewriter } from '../../../../Composables/useTypeWriter';
    import { useAudioPlayer } from '../../../../Composables/useAudioPlayer';
    import { useScriptNavigator } from '../../../../Composables/useScriptNavigator';
    import useStageForm from '../../../../Composables/useStageForm';
    import PauseContainer from '../../../container/PauseContainer.vue';
    import { route } from 'ziggy-js';
    import { router } from '@inertiajs/vue3';
    import { useLineAwait } from '../../../../Composables/useLineAwait';
    import Swal from 'sweetalert2';
    import LoadingContainer from '../../../container/LoadingContainer.vue';
    import NextStagePartModal from '../../../container/NextStagePartModal.vue';


    const geometryMeasurement_bg = '/images/common/backgrounds/geometry-measurement-bg.png';
    const defaultAvatar = '/images/common/default-profile.jpg';
    const npc_joseph = '/images/common/npc/joseph-explaining.png';
    const skipBtn = '/images/common/buttons/nextStageBtn.png';
    const demo_container = '/images/common/container/demo-container.png';
    const npc_joseph_speaking = '/images/common/npc/joseph-gif.gif';

    const pattern_logo = '/images/grade1/lessons/geometryMeasurement/pattern/patterns.png';
    const pattern_demo = '/images/grade1/lessons/geometryMeasurement/pattern/patterns2.gif';


    const firstPattern_image = [
        {
            key: 'firstCircle',
            img: '/images/grade1/lessons/geometryMeasurement/pattern/pattern1-circle.png'
        },
        {
            key: 'firstTriangle',
            img: '/images/grade1/lessons/geometryMeasurement/pattern/pattern1-triangle.png'
        },
        {
            key: 'secondCircle',
            img: '/images/grade1/lessons/geometryMeasurement/pattern/pattern1-circle.png'
        },
        {
            key: 'secondTriangle',
            img: '/images/grade1/lessons/geometryMeasurement/pattern/pattern1-triangle.png'
        },

    ];

    const firstPatternPiece_demo = [
        '/images/grade1/lessons/geometryMeasurement/pattern/pattern-piece1.png',
        '/images/grade1/lessons/geometryMeasurement/pattern/pattern-piece2.png'
    ];


    const secondPatternPiece_image = [
        {
            key: "firstPatternPatternPiece",
            img: [
                {
                    key: 'firstTriangle',
                    img: '/images/grade1/lessons/geometryMeasurement/pattern/pattern1-triangle.png'
                },
                {
                    key: 'secondTriangle',
                    img: '/images/grade1/lessons/geometryMeasurement/pattern/pattern1-triangle.png'
                },
                {
                    key: 'firstCircle',
                    img: '/images/grade1/lessons/geometryMeasurement/pattern/pattern1-circle.png'
                },
            ]
        },

        {
            key: "secondPatternPiece",
            img: [
                {
                    key: 'thirdTriangle',
                    img: '/images/grade1/lessons/geometryMeasurement/pattern/pattern1-triangle.png'
                },
                {
                    key: 'fourthTriangle',
                    img: '/images/grade1/lessons/geometryMeasurement/pattern/pattern1-triangle.png'
                },
                {
                    key: 'secondCircle',
                    img: '/images/grade1/lessons/geometryMeasurement/pattern/pattern1-circle.png'
                }
            ]
        }
      
    ];

    const secondpatternPiece_demo = '/images/grade1/lessons/geometryMeasurement/pattern/pattern-piece3.png';

    const thirdPattern_image = [
        {
            key: 'firstCircle',
            img: '/images/grade1/lessons/geometryMeasurement/pattern/pattern1-circle.png'
        },
        {
            key: 'firstsquare',
            img: '/images/grade1/lessons/geometryMeasurement/pattern/pattern1-square.png'
        },
        {
            key: 'secondCircle',
            img: '/images/grade1/lessons/geometryMeasurement/pattern/pattern1-circle.png'
        },
        {
            key: 'secondSquare',
            img: '/images/grade1/lessons/geometryMeasurement/pattern/pattern1-square.png'
        },
        {
            key: 'thirdCircle',
            img: '/images/grade1/lessons/geometryMeasurement/pattern/pattern1-circle.png'
        },

    ];

    const pattern_missing = '/images/grade1/lessons/geometryMeasurement/pattern/pattern-missing.png';


    const props = defineProps({
        isInstructionEnd: {type: Boolean, default: false},
        profile_pic: String,
        username: String,
        totalStar: Number,
        stageStatus: String
    });

    const emit = defineEmits(['updateisIntructionEnd', 'skipInstruction']);

    const isPauseStage = ref(false);
    const lesson_id = 3;
    const star_earned = 0;
    const status = ref("instruction_start");
    const {saveLessonProgress, getInstructionProgress, saveInstructionProgress} = useStageForm();


    const { t,tm,te } = useI18n();
    const SCRIPT_KEY = 'grade1.geometryMeasurement.stage3';
    const script = tm(SCRIPT_KEY);

    console.log("script: ", tm(SCRIPT_KEY));

    // Define global scene order 
    const sceneOrder = ['intro','firstPattern','patternPiece','prediction'];
    
    const { 
        // state
        sceneIndex, blockIndex, lineIndex,
        currentScene, currentBlock, currentLine, lines, blocks,
        
        //actions
        next, resetScene 
    } = useScriptNavigator(script, sceneOrder);

    const { text, isTyping, isPaused, speed, play, pause, resume, skip, setSpeed } = useTypewriter(120); // typing effect
    const { load, playAudio, stopAudio,pauseAudio, isPlaying, onEndedOnce, audioEl,checkAudioEnd, isAudioEnded, currentSrc, setVolume } = useAudioPlayer();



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


    const currentSfxVol = ref(100);
    function setSfxVolume(sfxVol)
    {
        currentSfxVol.value = sfxVol;
        console.log("SFX vol: ", currentSfxVol.value);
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
            loadingStatus.value = "Saving progress...";


            console.log("Saving Student Progress...");


            try{
                await saveLessonProgress(lesson_id, star_earned, status.value);
            }catch(error){
                console.error("Error saving lesson progress:", error);
            }finally{
                isLoading.value = false;
                loadingStatus.value = "Exiting...";
            }
        }
        console.log("END of The Instruction!");
        isStagePartComplete.value = true;
    }

    function handleNextStagePart() {
        isStagePartComplete.value = false;

        emit('updateisIntructionEnd');
    }


    const mode = ref('reading');

    async function switchMode(newMode) {

        if(newMode === mode.value){
            return;
        }

        autoRunId.value++;
        cancelPendingAuto?.();

        if(newMode === 'reading'){
            setSpeed(120);
            mode.value = 'reading';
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


        
        // console.log("Current Mode: ", newMode);
        // mode.value = newMode;

        const token = ++autoRunId.value;
        startAutoAdvance(token);

    }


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

    const currentText  = computed(() => lineObject.value.text);
    const currentAudio = computed(() => lineObject.value.audio);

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
    const isIntro = ref(false);



    const activePatternIndex = ref(null);
    const isCancelledAnimate = ref(false);
    const timeOutIds = ref([]);
    const pausedAtIndex = ref(null);
    const currentArrayToAnimate = ref(null);
    const currentArrayOptions = ref(null);


    function clearPendingTimeouts() {
        timeOutIds.value.forEach(id => clearTimeout(id));
        timeOutIds.value = [];
    }

    function animatePattern(array, options = {}) {
        const {
            initialDelay = 1500,   // delay before start
            stepDelay    = 1000,   // delay between increments
            resetDelay   = 1000    // delay before reset to null at the end
        } = options;

        currentArrayOptions.value = options;
        currentArrayToAnimate.value = array; 

        // cancel any running animation before starting new one
        clearPendingTimeouts();
        isCancelledAnimate.value = false;

        
        activePatternIndex.value = null;

        const startIndex = (pausedAtIndex.value !== null) ? pausedAtIndex.value : 0; // if meron pause index dun magsimula then pagwala start sa simula

        // schedule initial start
        const initialTimer = setTimeout(() => {
            if (isCancelledAnimate.value) return;

            activePatternIndex.value = startIndex;

            for (let i = startIndex + 1; i < array.length; i++) {
                const timer = setTimeout(() => {
                    if (isCancelledAnimate.value) return;

                    activePatternIndex.value = i;

                    if (i === array.length - 1) {
                        const resetTimer = setTimeout(() => {
                            if (!isCancelledAnimate.value) {
                                activePatternIndex.value = null;
                                console.log("active index reset to null");
                            }
                        }, resetDelay);
                        timeOutIds.value.push(resetTimer);
                    }

                }, (i - startIndex) * stepDelay);

                timeOutIds.value.push(timer);
            }

            pausedAtIndex.value = null;
        }, initialDelay);

        timeOutIds.value.push(initialTimer);
    }


    function cancelAnimate() {
        isCancelledAnimate.value = true;
        activePatternIndex.value = null;

        clearPendingTimeouts(); // clear all scheduled timers
        pausedAtIndex.value = null;
    }


    function pauseAnimate() {
        clearPendingTimeouts(); // clear all pending timeouts but keep current index
        isCancelledAnimate.value = true;
        pausedAtIndex.value = activePatternIndex.value;
        console.log("Paused at index:", pausedAtIndex);
    }

    function resumeAnimate(array, options = {}) {
        if (pausedAtIndex.value === null){
            return; // nothing to resume
        } 
        isCancelledAnimate.value = false;
        animatePattern(array, options);
    }



    
    const patternPieceIndex = ref(0);

    //visual cues like a scene pattern or controller
    function runCues() {
        const currScene = currentScene.value;
        const currBlock = currentBlock.value?.id ?? 'default';
        const li = lineIndex.value;

        cancelAnimate();

        // reset defaults
        highlightNpc.value = false
        isIntro.value = false;
        patternPieceIndex.value = 0;
        

        //example scene rules

        if(currScene === 'intro'){ //scene 1
            highlightNpc.value = true
            isIntro.value = true;

            if(li === 1){
                highlightNpc.value = false;
            }else if(li==2){
                highlightNpc.value = false;
                isIntro.value = false;
            }
        }

        if(currScene === 'firstPattern'){
            if(li === 1){
                animatePattern(firstPattern_image, { initialDelay: 1500, stepDelay: 1400 });
            }
        }

        if(currScene === 'patternPiece'){
            if(currBlock === 'intro'){
                if(li === 0){
                    patternPieceIndex.value = 0;
                }else if(li === 1){
                    activePatternIndex.value = 0;
                }else if(li === 2){
                    patternPieceIndex.value = 1;
                }
            }else if(currBlock === 'patternPiece_demo'){
                if(li === 1){
                    patternPieceIndex.value = 0;
                    animatePattern(secondPatternPiece_image[patternPieceIndex.value].img,{ initialDelay: 0, stepDelay: 1000 });
                }else if(li === 2){
                    patternPieceIndex.value = 1;
                    animatePattern(secondPatternPiece_image[patternPieceIndex.value].img,{ initialDelay: 0, stepDelay: 1000 });
                }
            }   
        }

        if(currScene === 'prediction'){
            if(li === 1){
                animatePattern(thirdPattern_image,{ initialDelay: 0, stepDelay: 1000 });
            }
            
        }

    }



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

        autoAdvanceTimeout.value = setTimeout(async()=>{
            autoAdvanceTimeout.value = null;
            const {advanced} = next();
            if(!advanced){
                await updateStage();
            }
        },1500);
    }

    
    watch([sceneIndex, blockIndex, lineIndex], () => {
        speak();  // if any index changes, re-speak and re-run cues


        if(mode.value === 'auto' && !isPauseStage.value){ // if mode is auto use startAutoAdvance to automate the next index or line
            setSpeed(60);
            const token = ++autoRunId.value;
            startAutoAdvance(token);
        }else{
            setSpeed(120);
            autoRunId.value++; // invalidate any pending waits
            cancelPendingAuto();
        }
    });


    

    
    async function onNext() {
        
        // if next and the mode is auto, next agad na line not double click
        if (mode.value === 'auto') {

            autoRunId.value++;  // invalidate any pending auto-advance
            cancelPendingAutoAdvance();

            if(isTyping.value){
                skip();
                cancelAnimate();
            }

            stopAudio?.();      // stop current audio right away

            const {advanced} =  next(); // move to the next line

            if(!advanced){
                await updateStage();
            }
            return;
        }

        if (isTyping.value) {    //check if still typing
            skip();     // fast-forward the typing
            stopAudio?.();
            cancelAnimate();
            return;
        }

        const {advanced} =  next(); // move to the next line

        if(!advanced){
           updateStage();
        }
    }

   

    const handlePauseDisplay = (action) => {
        if(action === 'pause'){
            console.log("Pause");
            isPauseStage.value = true;

            // Invalidate any pending auto-advance BEFORE pausing audio
            autoRunId.value++;
            cancelPendingAuto(); // remove listeners if you saved one

            if(activePatternIndex.value !== null){
                pauseAnimate();
                console.log("Pause Animate");
            }
            pause();
            pauseAudio();

            return;

        }else if(action === 'resume'){
            window.bgm.volume = 0.1;
            isPauseStage.value = false;
            if(isTyping.value){
                playAudio?.();
                resume();
            }

            if(pausedAtIndex.value !== null){
                resumeAnimate(currentArrayToAnimate.value, currentArrayOptions.value);
            }


            //check if the end or not of the audio to resume playing
            if(currentAudio.value && mode.value !== 'reading'){
                const el = audioEl?.value;
                if (!checkAudioEnd(el)) {
                    if (!isPlaying.value){
                        playAudio();
                    } 
                }
            }


            if(mode.value === 'auto'){
                const token = ++autoRunId.value;
                startAutoAdvance(token);
            }
        }
    }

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

        console.log("Exit isLoading: ", isLoading.value);

        console.log("Page Status: ", props.stageStatus);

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
    
    const currentPage = 'instruction';
    const skipInstruction = () => {
        emit('skipInstruction', currentPage);
    }


    const isReadyToSkip = ref(false);
    onMounted(async () => {
        window.bgm.volume = 0.1;
        if(props.stageStatus === 'completed' || props.stageStatus === 'instruction_done' || props.stageStatus === 'interactivity_done'){
            isReadyToSkip.value = true;
            console.log("Stage Status: ", props.stageStatus);
        }


        if(props.stageStatus !== 'instruction_done' && props.stageStatus !== 'completed' && props.stageStatus !== 'interactivity_done'){
            const progress = await getInstructionProgress(lesson_id);
            console.log("Instruction Progress: ", progress);

            if(progress && progress.line_index !== undefined){
                console.log("Progress entered");
                lineIndex.value = progress.line_index;
                sceneIndex.value = progress.scene_index;
                blockIndex.value = progress.block_index;
            }
        }

        console.log("Stage Status: ", props.stageStatus);
        setTimeout(() => {
            speak(); // speak the very first line after 2 seconds
        }, 500);
    });



</script>