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

        <div class="absolute lg:top-[-1rem] right-5" v-if="isReadyToSkip">
            <button @click="skipInstruction" class="cursor-pointer">
                <img :src="skipBtn" alt="" class="object-contain w-10 lg:w-15 h-auto">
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
                    <div class="flex justify-center">
                        <img :src="subtraction_logo" alt="Subtraction logo" class="object-contain w-90 lg:w-150 h-auto">
                    </div>
                </div>

                <!-- Scene 2: numberBondsDemo -->
                <div 
                    class="flex-1 flex justify-center" 
                    v-if="currentScene === 'numberBondsDemo' && !highlightNpc"
                >

                    <div class="relative">
                        <img :src="container" alt="Container" class="w-65 lg:w-150 h-auto">


                        <div 
                            v-if="lineIndex === 5"
                            class="absolute top-[-1rem] lg:top-[-2rem] w-full flex justify-center"
                        >
                             <img 
                                :src="numberBonds_formula" 
                                alt="" 
                                class="object-contain w-[160px] lg:w-[300px] h-auto"
                            >
                        </div>

                        <div class="absolute inset-0 flex justify-center items-center">
                            <img 
                                :src="numberBondsDemo[lineIndex]" 
                                alt="" 
                                class="object-contain w-[190px] lg:w-[350px] h-auto"
                            >
                        </div>
                    </div>
                </div>


                <!-- Scene 2: subtractionFirstExample -->
                <div 
                    class="flex-1 flex justify-center" 
                    v-if="currentScene === 'subtractionFirstExample' && !highlightNpc"
                >

                    <div class="relative">
                        <img :src="container" alt="Container" class="w-65 lg:w-150 h-auto">


                        <div 
                            class="absolute top-[-1rem] lg:top-[-2rem] w-full flex justify-center"
                            v-if="lineIndex >=8"
                        >
                            <img 
                                :src="firstExample.equation_img[equation_index]" 
                                alt="" 
                                class="object-contain w-[170px] md:w-[180px] lg:w-[300px] h-auto"
                            >
                        </div>

                        <div class="absolute inset-0 flex justify-center items-center px-5">

                            <!-- :class="{ 'animate-bounce': Array.isArray(activeObjectIndex) ? activeObjectIndex.includes(i) : activeObjectIndex === i }" -->
                            
                            <div class="flex flex-wrap justify-center gap-2">
                                <img
                                    v-for="(donut, i) in donuts"
                                    :key="i"
                                    :src="donut"
                                    alt="donut"
                                    class="h-[25px] lg:h-[60px] w-auto"
                                    
                                    :class="{
                                        'animate-bounce': Array.isArray(activeObjectIndex) ? activeObjectIndex.includes(i) : activeObjectIndex === i,
                                        'animate-fade-out': Array.isArray(fadingIndices) ? fadingIndices.includes(i) : fadingIndices === i
                                    }"

                                />
                            </div>
                            
                            

                            <div>
                                <img 
                                    :src="firstExample.numberBonds_img[numberBonds_index]" 
                                    alt="" 
                                    class="object-contain md:w-[320px] lg:w-[450px] h-auto"
                                >
                            </div>

                        </div>
                    </div>

                </div>


                <!-- Scene 3: subtractionSecondExample -->
                <div 
                    class="flex-1 flex justify-center" 
                    v-if="currentScene === 'subtractionSecondExample' && !highlightNpc"
                >

                    <div class="relative">
                        <img :src="container" alt="Container" class="w-65 lg:w-150 h-auto">


                        <div 
                            class="absolute top-[-1rem] lg:top-[-2rem] w-full flex justify-center"
                            v-if="lineIndex >= 9"
                        >
                            <img 
                                :src="secondExample.equation_img[equation_index]" 
                                alt="" 
                                class="object-contain w-[170px] lg:w-[300px] h-auto"
                            >
                        </div>

                        <div class="w-full absolute inset-0 flex justify-center items-center px-5 gap-x-2">

                            
                            <div class="w-full relative">

                                <img :src="tray" alt="" class="w-[250px] lg:w-[300px] h-auto">

                                <div class="absolute inset-0 flex justify-center items-center">
                                    <div class="flex flex-wrap justify-center gap-2 px-3 lg:px-5">
                                        <img
                                            v-for="(cookie, i) in cookies"
                                            :key="i"
                                            :src="cookie"
                                            alt="cookie"
                                            class="h-[12px] lg:h-[50px] w-auto"
                                            
                                            :class="{
                                                'animate-bounce': Array.isArray(activeObjectIndex) ? activeObjectIndex.includes(i) : activeObjectIndex === i,
                                                'animate-fade-out': Array.isArray(fadingIndices) ? fadingIndices.includes(i) : fadingIndices === i
                                            }"

                                        />
                                    </div>
                                </div>
                            </div>
                            
                            
                            

                            <div>
                                <img 
                                    :src="secondExample.numberBonds_img[numberBonds_index]" 
                                    alt="" 
                                    class="object-contain w-[250px] lg:w-[450px] h-auto"
                                >
                            </div>

                        </div>
                    </div>

                </div>


                


                <!-- NPC positions -->
                <div class="flex justify-end mr-3 lg:mr-5" v-if="!highlightNpc"> 
                    <img :src="npc_ana_speaking" alt="NPC" class="object-contain w-43 md:w-41 lg:w-93 h-auto" v-if="isSpeaking"/>
                    <img :src="npc_ana" alt="NPC" class="object-contain w-43 md:w-41 lg:w-93 tab:w-112 lg:w-93 h-auto" v-else/>
                </div>

                <div class="w-full flex justify-center mr-3 lg:mr-5" v-else>
                    <img :src="npc_ana_speaking" alt="NPC" class="object-contain w-43 md:w-41 lg:w-93 h-auto" v-if="isSpeaking"/>
                    <img :src="npc_ana" alt="NPC" class="object-contain w-43 md:w-41 tab:w-112 lg:w-93 h-auto" v-else/>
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
            <LoadingContainer :status="'Exiting'"/>
        </div>

        <div v-if="isStagePartComplete">
            <NextStagePartModal :npc_display="npc_ana" :stage_part="'instruction'" @clickNextStagePart="handleNextStagePart"/>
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
    const container = '/images/common/container/demo-container.png'; 


    const subtraction_logo = '/images/grade1/lessons/numberOperations/subtraction/subtraction-logo.png';
    
    const numberBonds_formula = '/images/grade1/lessons/numberOperations/subtraction/numberBonds-demo/numberBonds-formula.png'
    const numberBondsDemo = [
        '/images/grade1/lessons/numberOperations/subtraction/numberBonds-demo/empty-numberBonds.png',
        '/images/grade1/lessons/numberOperations/subtraction/numberBonds-demo/numberBonds-1.png',
        '/images/grade1/lessons/numberOperations/subtraction/numberBonds-demo/numberBonds-2.png',
        '/images/grade1/lessons/numberOperations/subtraction/numberBonds-demo/numberBonds-3.png',
        '/images/grade1/lessons/numberOperations/subtraction/numberBonds-demo/numberBonds-4.png',
        '/images/grade1/lessons/numberOperations/subtraction/numberBonds-demo/numberBonds-4.png',
    ];


    const donuts = ref([
        '/images/grade1/lessons/numberOperations/subtraction/firstExample/white-donut.png',
        '/images/grade1/lessons/numberOperations/subtraction/firstExample/white-donut.png',
        '/images/grade1/lessons/numberOperations/subtraction/firstExample/white-donut.png',
        '/images/grade1/lessons/numberOperations/subtraction/firstExample/white-donut.png',
        '/images/grade1/lessons/numberOperations/subtraction/firstExample/white-donut.png'
    ]);



    const firstExample = {
        numberBonds_img: [
            '/images/grade1/lessons/numberOperations/subtraction/example-empty-numberBonds.png',
            '/images/grade1/lessons/numberOperations/subtraction/firstExample/numberBonds-1.png',
            '/images/grade1/lessons/numberOperations/subtraction/firstExample/numberBonds-2.png',
            '/images/grade1/lessons/numberOperations/subtraction/firstExample/numberBonds-3.png',
        ],

        equation_img: [
            '/images/grade1/lessons/numberOperations/subtraction/firstExample/equation-1.png',
            '/images/grade1/lessons/numberOperations/subtraction/firstExample/equation-2.png',
            '/images/grade1/lessons/numberOperations/subtraction/firstExample/equation-3.png',
        ]
    }

    const tray = '/images/grade1/lessons/numberOperations/subtraction/secondExample/tray.png';
    const cookies = ref([
        '/images/grade1/lessons/numberOperations/subtraction/secondExample/cookie.png',
        '/images/grade1/lessons/numberOperations/subtraction/secondExample/cookie.png',
        '/images/grade1/lessons/numberOperations/subtraction/secondExample/cookie.png',
        '/images/grade1/lessons/numberOperations/subtraction/secondExample/cookie.png',
        '/images/grade1/lessons/numberOperations/subtraction/secondExample/cookie.png',
        '/images/grade1/lessons/numberOperations/subtraction/secondExample/cookie.png',
        '/images/grade1/lessons/numberOperations/subtraction/secondExample/cookie.png',
        '/images/grade1/lessons/numberOperations/subtraction/secondExample/cookie.png',
        '/images/grade1/lessons/numberOperations/subtraction/secondExample/cookie.png',
        '/images/grade1/lessons/numberOperations/subtraction/secondExample/cookie.png',
    ]);


    const secondExample = {
        numberBonds_img: [
            '/images/grade1/lessons/numberOperations/subtraction/example-empty-numberBonds.png',
            '/images/grade1/lessons/numberOperations/subtraction/secondExample/numberBonds-1.png',
            '/images/grade1/lessons/numberOperations/subtraction/secondExample/numberBonds-2.png',
            '/images/grade1/lessons/numberOperations/subtraction/secondExample/numberBonds-3.png',
        ],

        equation_img: [
            '/images/grade1/lessons/numberOperations/subtraction/secondExample/equation-1.png',
            '/images/grade1/lessons/numberOperations/subtraction/secondExample/equation-2.png',
            '/images/grade1/lessons/numberOperations/subtraction/secondExample/equation-3.png',
        ]
    };
    


    //local variable section:
    const isPauseStage = ref(false);
    const lesson_id = 6;
    const star_earned = 0;
    const status = ref("instruction_start");
    const {saveLessonProgress, getInstructionProgress, saveInstructionProgress} = useStageForm();


    //getting script variable
    const { t,tm,te } = useI18n();
    const SCRIPT_KEY = 'grade1.numberOperation.stage3';
    const script = tm(SCRIPT_KEY);

    console.log("script stage 3: ", script);

    // Define global scene order 
    const sceneOrder = ['intro','numberBondsDemo','subtractionFirstExample','subtractionSecondExample'];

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
            console.log("Saving Student Progress...");

            try{
                await saveLessonProgress(lesson_id, star_earned, status.value);
            }catch(error){
                console.error("Error saving lesson progress:", error);
            }
        }
        console.log("END of The Instruction!");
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


    //animation section:
    const activeObjectIndex = ref(null);
    const isCancelledAnimate = ref(false);
    const timeOutIds = ref([]);
    const pausedAtIndex = ref(null);
    const currentArrayToAnimate = ref(null);
    const currentArrayOptions = ref(null);


    function clearPendingTimeouts() {
        timeOutIds.value.forEach(id => clearTimeout(id));
        timeOutIds.value = [];
    }


    function animateObject(array, options = {}) {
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

        
        activeObjectIndex.value = null;

        const startIndex = (pausedAtIndex.value !== null) ? pausedAtIndex.value : 0; // if meron pause index dun magsimula then pagwala start sa simula

        // schedule initial start
        const initialTimer = setTimeout(() => {
            if (isCancelledAnimate.value) return;

            activeObjectIndex.value = startIndex;

            for (let i = startIndex + 1; i < array.length; i++) {
                const timer = setTimeout(() => {
                    if (isCancelledAnimate.value) return;

                    activeObjectIndex.value = i;

                    if (i === array.length - 1) {
                        const resetTimer = setTimeout(() => {
                            if (!isCancelledAnimate.value) {
                                activeObjectIndex.value = null;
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
    
    
    const fadingIndices = ref([]);
    const removeDonutsTimeouts = ref([]);
    const removeCookiesTimeouts = ref([]);
    
    const isAnimateRemoveDonuts = ref(false);
    const isAnimateRemoveCookies = ref(false);


    function animateRemoveDonuts() {
        if (isAnimateRemoveDonuts.value) return; // prevent double trigger
        isAnimateRemoveDonuts.value = true;

        activeObjectIndex.value = [3, 4];
        removeDonutsTimeouts.value.forEach(t => clearTimeout(t));
        removeDonutsTimeouts.value = [];

        removeDonutsTimeouts.value.push(setTimeout(() => {
            fadingIndices.value = [3, 4];
        }, 4000));

        removeDonutsTimeouts.value.push(setTimeout(() => {
            isAnimateRemoveDonuts.value = false;
            activeObjectIndex.value = [];
            donuts.value = donuts.value.slice(0, 3);
            fadingIndices.value = [];
        }, 5000));
    }


    function animateRemoveCookies() {
        if (isAnimateRemoveCookies.value) return;
        isAnimateRemoveCookies.value = true;

        activeObjectIndex.value = [7, 8, 9];
        removeCookiesTimeouts.value.forEach(t => clearTimeout(t));
        removeCookiesTimeouts.value = [];

        removeCookiesTimeouts.value.push(setTimeout(() => {
            fadingIndices.value = [7, 8, 9];
        }, 4000));

        removeCookiesTimeouts.value.push(setTimeout(() => {
            isAnimateRemoveCookies.value = false;
            activeObjectIndex.value = [];
            cookies.value = cookies.value.slice(0, cookies.value.length - 3);
            fadingIndices.value = [];
        }, 5000));
    }


    function fastForwardAnimations() {
        //  Stop & finalize donuts animation if it's active
        if (isAnimateRemoveDonuts.value) {
            removeDonutsTimeouts.value.forEach(t => clearTimeout(t));
            removeDonutsTimeouts.value = [];

            activeObjectIndex.value = [];
            fadingIndices.value = [];
            donuts.value = donuts.value.slice(0, 3);
            isAnimateRemoveDonuts.value = false;
        }

        //  Stop & finalize cookies animation if it's active
        if (isAnimateRemoveCookies.value) {
            removeCookiesTimeouts.value.forEach(t => clearTimeout(t));
            removeCookiesTimeouts.value = [];

            activeObjectIndex.value = [];
            fadingIndices.value = [];
            cookies.value = cookies.value.slice(0, cookies.value.length - 3);
            isAnimateRemoveCookies.value = false;
        }
    }






    function cancelAnimate() {
        isCancelledAnimate.value = true;
        activeObjectIndex.value = null;

        clearPendingTimeouts(); // clear all scheduled timers
        pausedAtIndex.value = null;
    }


    function pauseAnimate() {
        clearPendingTimeouts(); // clear all pending timeouts but keep current index
        isCancelledAnimate.value = true;
        pausedAtIndex.value = activeObjectIndex.value;
        console.log("Paused at index:", pausedAtIndex);
    }

    function resumeAnimate(array, options = {}) {
        if (pausedAtIndex.value === null){
            return; // nothing to resume
        } 
        isCancelledAnimate.value = false;
        animateObject(array, options);
    }




    const highlightNpc = ref(false); 
    const numberBonds_index = ref(null);
    const equation_index = ref(null);

    //visual cues like a scene pattern or controller
    function runCues() {
        const currScene = currentScene.value;
        const currBlock = currentBlock.value?.id ?? 'default';
        const li = lineIndex.value;


        cancelAnimate();

        // reset defaults
        highlightNpc.value = false;
        numberBonds_index.value = null;
        equation_index.value = null;


        if(currScene === 'intro'){
            if(li === 0){
                highlightNpc.value = true;
            }
        }
        else if(currScene === 'subtractionFirstExample'){
            if(li >= 0 && li <= 1){
                numberBonds_index.value = 0;

                if(li === 1){
                    animateObject(donuts.value, {initialDelay: 500, stepDelay: 1000});
                }
            }else if(li >=2 && li <= 4){
                numberBonds_index.value = 1;

                if(li === 3){
                    animateRemoveDonuts();
                }

                if(li === 4){
                    numberBonds_index.value = 2;
                }
            }else if(li >=5){
                numberBonds_index.value = 3;

                if(li === 8){
                    equation_index.value = 0;
                }else if(li==9){
                    equation_index.value = 1;
                }else if(li === 10){
                    equation_index.value = 2;
                }
            }
        }


        else if(currScene === 'subtractionSecondExample'){

            if(li === 0){
                highlightNpc.value = true;
            }

            if(li >= 1 && li <= 2){
                numberBonds_index.value = 0;

                if(li === 2){
                    animateObject(cookies.value, {initialDelay: 500, stepDelay: 1000});
                }
            }else if(li >= 3 && li <= 5){
                numberBonds_index.value = 1;

                if(li === 4){
                    //remove cookies
                    animateRemoveCookies();
                }

                if(li === 5){
                    numberBonds_index.value = 2;
                }
            }else if(li >= 6){
                numberBonds_index.value = 3;

                 if(li === 9){
                    equation_index.value = 0;
                }else if(li==10){
                    equation_index.value = 1;
                }else if(li === 11){
                    equation_index.value = 2;
                }
                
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

        if (isAnimateRemoveDonuts.value || isAnimateRemoveCookies.value) {
         fastForwardAnimations();//fast forward the animation of removing cookies and donuts
        }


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

        if(isTyping.value){
            skip();
            stopAudio?.();
            cancelAnimate();
            return;
        }

        const {advanced} =  next(); // move to the next line
        if(!advanced){
            await updateStage();
        }
        
    }


    //pause function
    const handlePauseDisplay = (action) => {
        if(action === 'pause'){
            
            isPauseStage.value = true;

            // Invalidate any pending auto-advance BEFORE pausing audio
            autoRunId.value++;
            cancelPendingAuto(); // remove listeners if you saved one
            
            if(activeObjectIndex.value !== null){
                pauseAnimate();
                console.log("Pause Animate");
            }

            pause();
            pauseAudio();
           
            return;

        }else if(action === 'resume'){
            isPauseStage.value = false;
            window.bgm.volume = 0.1;

            if(isTyping.value){
                resume();
            }

            if(pausedAtIndex.value !== null){
                resumeAnimate(currentArrayToAnimate.value, currentArrayOptions.value);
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