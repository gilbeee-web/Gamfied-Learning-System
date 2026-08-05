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

                <!-- Scene 1 intro -->
                <div 
                    class="flex-1 flex justify-center" 
                    v-if="currentScene === 'intro' && !highlightNpc"
                >

                    <div class="relative w-full max-w-[250px] lg:max-w-[600px] mx-auto">

                        <!-- Roof (overlap and responsive) -->
                        <img 
                            :src="roofImg"
                            class="absolute top-0 left-0 w-full object-contain z-50"
                        />

                        <!-- Rooms -->
                        <div 
                            class="
                                flex w-full leading-none 
                                pt-[20px]          /* mobile overlap */
                                lg:pt-[55px]
                                
                            "
                        >

                            <img :src="tensRoomImg" class="w-1/2 object-contain" />
                            <img :src="onesRoomImg" class="w-1/2 object-contain" />
                           
                        </div>

                    </div>


                </div>


                <!-- Scene 2 blocks intro -->
                <div 
                    class="flex-1 flex justify-center" 
                    v-if="currentScene === 'tensOnesBlocksIntro' && !highlightNpc"
                >

                    <div class="relative w-full max-w-[260px] lg:max-w-[600px] mx-auto">

                        <!-- Roof (overlap and responsive) -->
                        <img 
                            :src="roofImg"
                            class="absolute top-0 left-0 w-full object-contain z-50"
                        />

                    
                        <!-- Rooms -->
                        <div 
                            class="
                                flex w-full leading-none 
                                pt-[20px]          /* mobile overlap */
                                lg:pt-[55px]
                            "
                        >

                            <div class="relative w-1/2">
                                <img :src="tensRoomImg" class="w-full object-contain" />

                                <div class="absolute inset-0 flex justify-center items-center">

                                    <div class="flex gap-x-3 items-center">
                                        <img 
                                            :src="tensBlockImg" 
                                            alt="" 
                                            class="object-contain w-[8px] lg:w-[15px] h-auto"
                                            :class="{
                                                'animate-bounce' : lineIndex === 1 || lineIndex === 2 || lineIndex === 4,
                                                'animate-zoom': lineIndex === 7
                                            }"
                                        >

                                        <span 
                                            class="text-white font-semibold lg:text-3xl" 
                                            v-if="isShowNumberLabel"
                                        >
                                            =
                                        </span>
                                        
                                        <span 
                                            v-if="isShowNumberLabel && tensNumberLabel"
                                            class="text-white font-semibold lg:text-3xl"
                                            :class="{'animate-zoom text-yellow-500' : lineIndex === 4 || lineIndex === 7}"
                                        >
                                            {{ tensNumberLabel }}
                                        </span>
                                    </div>

                                    
                                </div>

                            </div>


                            <div class="relative w-1/2">
                                <img :src="onesRoomImg" class="w-full object-contain" />


                                <!-- <div class="absolute top-5 lg:top-10 w-full flex justify-center" v-if="isShowNumberLabel">
                                    <span 
                                        class="text-white font-semibold lg:text-3xl"
                                        :class="{'animate-zoom text-yellow-500' : lineIndex === 8 || lineIndex === 6}"
                                    >
                                        {{ onesNumberLabel }}
                                    </span>
                                </div> -->

                                <div class="absolute inset-0 flex justify-center items-center">

                                    <div class="flex gap-x-3 items-center">
                                        <img 
                                            :src="onesBlockImg" 
                                            alt="" 
                                            class="object-contain w-[30px] lg:w-[70px] h-auto"
                                            :class="{
                                                'animate-bounce' : lineIndex === 3,
                                                'animate-zoom': lineIndex === 8
                                            }"
                                        >
                                        
                                        <span 
                                            class="text-white font-semibold lg:text-3xl" 
                                            v-if="isShowNumberLabel && onesNumberLabel"
                                        >
                                            =
                                        </span>

                                        <span 
                                            v-if="isShowNumberLabel"
                                            class="text-white font-semibold lg:text-3xl"
                                            :class="{'animate-zoom text-yellow-500' : lineIndex === 8 || lineIndex === 6}"
                                        >
                                            {{ onesNumberLabel }}
                                        </span>

                                    </div>
                                   
                                </div>
                            </div>
                        </div>

                    </div>


                </div>


                
                <!-- Scene 3  counting blocks -->
                <div 
                    class="flex-1 flex justify-center" 
                    v-if="currentScene === 'practiceCountingPlaceValues' && !highlightNpc"
                >

                    <div class="relative w-full max-w-[260px] lg:max-w-[600px] mx-auto">

                        <!-- Roof (overlap and responsive) -->
                        <img 
                            :src="roofImg"
                            class="absolute top-0 left-0 w-full object-contain z-50"
                        />

                        <!-- Rooms -->
                        <div 
                            class="
                                flex w-full leading-none 
                                pt-[20px]          /* mobile overlap */
                                lg:pt-[55px]
                            "
                        >

                            <div class="relative w-1/2">
                                <img :src="tensRoomImg" class="w-full object-contain" />

                                <div 
                                    class="absolute top-5 lg:top-10 w-full flex justify-center"
                                    v-if="lineIndex >= 7"
                                >
                                    <span class="text-white font-semibold lg:text-3xl">{{ tensNumberLabel }}</span>
                                </div>

                                <div 
                                    class="absolute inset-0 flex gap-x-5 lg:gap-x-10 justify-center items-center"
                                    v-if="lineIndex >= 3"
                                >
                                    <img 
                                        v-for="(tens_block,i) in threeTensBlock" 
                                        :key="i"
                                        :src="tens_block" 
                                        class="object-contain w-[6px] lg:w-[15px] h-auto"
                                        :class="{ 'animate-bounce': isAnimateTens && activeBlockIndex === i }"
                                    />
                                </div>

                            </div>


                            <div class="relative w-1/2">
                                <!-- Background room image -->
                                <img :src="onesRoomImg" class="w-full object-contain" />


                                <div 
                                    class="absolute top-5 lg:top-10 w-full flex justify-center"
                                    v-if="lineIndex >= 1"
                                >
                                    <span class="text-white font-semibold lg:text-3xl">{{ onesNumberLabel }}</span>
                                </div>

                                <!-- Flex container for blocks -->
                                <div 
                                    class="absolute inset-0 flex justify-center items-center p-2"
                                    v-if="lineIndex >= 0"
                                >
                                    
                                    <div class="flex flex-wrap justify-center gap-2 px-3 lg:px-10">
                                        <img
                                            v-for="(ones_block, i) in fiveOnesBlocks"
                                            :key="i"
                                            :src="ones_block"
                                            alt=""
                                            class="block h-[20px] lg:h-[50px] w-auto"
                                            :class="{ 'animate-bounce': isAnimateOnes && activeBlockIndex === i }"
                                        />
                                    </div>
                                </div>
                            </div>

                        </div>

                    </div>


                </div>




                <!-- Scene 4  combining and counting blocks -->
                <div 
                    class="flex-1 flex justify-center" 
                    v-if="currentScene === 'practiceCombiningPlaceValue' && !highlightNpc"
                >

                    <div class="relative w-full max-w-[260px] lg:max-w-[600px] mx-auto">

                        <!-- Roof (overlap and responsive) -->
                        <img 
                            :src="lineIndex < 7 ? roofImg : roofImg2"
                            class="absolute top-0 left-0 w-full object-contain z-50"
                        />

                        <!-- Rooms -->
                        <div 
                            class="
                                flex w-full leading-none 
                                pt-[20px]          /* mobile overlap */
                                lg:pt-[55px]
                            "
                        >

                            <div class="relative w-1/2">
                                <img :src="tensRoomImg" class="w-full object-contain" />

                                <div 
                                    class="absolute top-5 lg:top-10 right-5 lg:right-10"
                                    
                                >
                                    <span 
                                        class="text-white font-semibold lg:text-3xl"
                                        :class="{'animate-zoom text-yellow-500' : lineIndex === 5}"
                                        v-if="lineIndex < 7"
                                    >
                                        {{ tensNumberLabel / 10 }}
                                    </span>
                                </div>

                                <div 
                                    class="absolute inset-0 flex gap-x-5 lg:gap-x-10 justify-center items-center"
                                >
                                    <img 
                                        v-for="(tens_block,i) in threeTensBlock" 
                                        :key="i"
                                        :src="tens_block" 
                                        class="object-contain w-[6px] lg:w-[15px] h-auto"
                                        :class="{ 'animate-bounce': isAnimateTens && activeBlockIndex === i }"
                                    />
                                </div>

                            </div>


                            <div class="relative w-1/2">
                                <!-- Background room image -->
                                <img :src="onesRoomImg" class="w-full object-contain" />


                                <div 
                                    class="absolute top-5 lg:top-10 left-3 lg:left-6"
                                >
                                    <span 
                                        class="text-white font-semibold lg:text-3xl"
                                        :class="{'animate-zoom text-yellow-500' : lineIndex === 6}"
                                        v-if="lineIndex < 7"
                                    >
                                        {{ onesNumberLabel }}
                                    </span>
                                </div>

                                <!-- Flex container for blocks -->
                                <div 
                                    class="absolute inset-0 flex justify-center items-center p-2"
                                >
                                    
                                    <div class="flex flex-wrap justify-center gap-2 px-3 lg:px-10">
                                        <img
                                            v-for="(ones_block, i) in fiveOnesBlocks"
                                            :key="i"
                                            :src="ones_block"
                                            alt=""
                                            class="block h-[20px] lg:h-[50px] w-auto"
                                            :class="{ 'animate-bounce': isAnimateOnes && activeBlockIndex === i }"
                                        />
                                    </div>
                                </div>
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
    import LoadingContainer from '../../../container/LoadingContainer.vue';
    import { useAudioPlayer } from '../../../../Composables/useAudioPlayer';
    import { useTypewriter } from '../../../../Composables/useTypeWriter';
    import { useLineAwait } from '../../../../Composables/useLineAwait';
    import { useScriptNavigator } from '../../../../Composables/useScriptNavigator';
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



    const onesRoomImg = '/images/grade1/lessons/numberOperations/place-value/ones-room.png'; 
    const tensRoomImg = '/images/grade1/lessons/numberOperations/place-value/tens-room.png'; 
    const roofImg = '/images/grade1/lessons/numberOperations/place-value/roof.png'; 
    const roofImg2 = '/images/grade1/lessons/numberOperations/place-value/roof2.png';

    const onesBlockImg = '/images/grade1/lessons/numberOperations/place-value/ones-block.png';
    const tensBlockImg = '/images/grade1/lessons/numberOperations/place-value/tens-block.png';


    //local variable section:
    const isPauseStage = ref(false);
    const lesson_id = 5; // change this to lesson 5
    const star_earned = 0;
    const status = ref("instruction_start");
    const {saveLessonProgress, getInstructionProgress, saveInstructionProgress} = useStageForm();


    //getting script variable
    const { t,tm,te } = useI18n();
    const SCRIPT_KEY = 'grade1.numberOperation.stage2';
    const script = tm(SCRIPT_KEY);

    console.log("script: ", script);

    // Define global scene order 
    const sceneOrder = ['intro','tensOnesBlocksIntro', 'practiceCountingPlaceValues', 'practiceCombiningPlaceValue'];

    const { 
        // state
        sceneIndex, blockIndex, lineIndex,
        currentScene, currentBlock, currentLine, lines, blocks,
        
        //actions
        next, resetScene 
    } = useScriptNavigator(script, sceneOrder);

    
    const { text, isTyping, isPaused, speed, play, pause, resume, skip, setSpeed } = useTypewriter(150); // typing effect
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
            pauseAudio?.();
            setSpeed(120); //set speed of typing animation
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



    //animate section:

    const fiveOnesBlocks = [
        '/images/grade1/lessons/numberOperations/place-value/ones-block.png',
        '/images/grade1/lessons/numberOperations/place-value/ones-block.png',
        '/images/grade1/lessons/numberOperations/place-value/ones-block.png',
        '/images/grade1/lessons/numberOperations/place-value/ones-block.png',
        '/images/grade1/lessons/numberOperations/place-value/ones-block.png'
    ];

    const threeTensBlock = [
        '/images/grade1/lessons/numberOperations/place-value/tens-block.png',
        '/images/grade1/lessons/numberOperations/place-value/tens-block.png',
        '/images/grade1/lessons/numberOperations/place-value/tens-block.png'
    ];


    const activeBlockIndex = ref(null);
    const isCancelledAnimate = ref(false);
    const timeOutIds = ref([]);
    const pausedAtIndex = ref(null);
    const currentArrayToAnimate = ref(null);
    const currentArrayOptions = ref(null);


    function clearPendingTimeouts() {
        timeOutIds.value.forEach(id => clearTimeout(id));
        timeOutIds.value = [];
    }



    function animateBlocks(array, options = {}) {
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

        
        activeBlockIndex.value = null;

        const startIndex = (pausedAtIndex.value !== null) ? pausedAtIndex.value : 0; // if meron pause index dun magsimula then pagwala start sa simula

        // schedule initial start
        const initialTimer = setTimeout(() => {
            if (isCancelledAnimate.value) return;

            activeBlockIndex.value = startIndex;

            for (let i = startIndex + 1; i < array.length; i++) {
                const timer = setTimeout(() => {
                    if (isCancelledAnimate.value) return;

                    activeBlockIndex.value = i;

                    if(isAnimateOnes.value){
                        onesNumberLabel.value = i + 1; 
                    }else if(isAnimateTens.value){
                        tensNumberLabel.value = (i + 1) * 10;
                    }


                    if (i === array.length - 1) {
                        const resetTimer = setTimeout(() => {
                            if (!isCancelledAnimate.value) {
                                activeBlockIndex.value = null;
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
        activeBlockIndex.value = null;

        clearPendingTimeouts(); // clear all scheduled timers
        pausedAtIndex.value = null;
    }


    function pauseAnimate(){
        clearPendingTimeouts(); // clear all pending timeouts but keep current index
        isCancelledAnimate.value = true;
        pausedAtIndex.value = activeBlockIndex.value;
        console.log("Paused at index:", pausedAtIndex);
    }

    function resumeAnimate(array, options = {}) {
        if (pausedAtIndex.value === null){
            return; // nothing to resume
        } 
        isCancelledAnimate.value = false;
        animateBlocks(array, options);
    }





    const highlightNpc = ref(false); 
    const onesNumberLabel = ref(null);
    const tensNumberLabel = ref(null);
    const isShowNumberLabel = ref(false);
    const isAnimateTens = ref(false);
    const isAnimateOnes = ref(false);

    //visual cues like a scene pattern or controller
    function runCues() {
        const currScene = currentScene.value;
        const currBlock = currentBlock.value?.id ?? 'default';
        const li = lineIndex.value;

        cancelAnimate();

        // reset defaults
        highlightNpc.value = false;
        isShowNumberLabel.value = false;
        
        isAnimateOnes.value = false;
        isAnimateTens.value = false;


        if(currScene === 'intro'){
            if(li === 0){
                highlightNpc.value = true;
            }
        }else if(currScene === 'tensOnesBlocksIntro'){
            if(li >= 5){
                // tensNumberLabel.value = null;
                // onesNumberLabel.value = null;

                isShowNumberLabel.value = true;
                tensNumberLabel.value = 10;

                if(li >= 6){
                    onesNumberLabel.value = 1;
                }
            }
        }else if(currScene === 'practiceCountingPlaceValues'){  

            if(li === 0){
                tensNumberLabel.value = 10;
                onesNumberLabel.value = 1;
            }
            
            if(li === 1){
                isAnimateOnes.value = true;
                onesNumberLabel.value = 1;
                animateBlocks(fiveOnesBlocks, {initialDelay: 500, stepDelay: 1500});
            }
            
            if(li === 7){
                isAnimateTens.value = true;
                tensNumberLabel.value = 10;
                animateBlocks(threeTensBlock, {initialDelay: 500, stepDelay: 500});
            }

        }else if(currScene === 'practiceCombiningPlaceValue'){

            if(li === 0){
                tensNumberLabel.value = 0;
                onesNumberLabel.value = 0;
            }
            

            if(li === 2){
                isAnimateTens.value = true;
                tensNumberLabel.value = 10;
                animateBlocks(threeTensBlock, {initialDelay: 500, stepDelay: 1500});
            }

            if(li === 4){
                isAnimateOnes.value = true;
                onesNumberLabel.value = 1;
                animateBlocks(fiveOnesBlocks, {initialDelay: 500, stepDelay: 1500});
            }

        }


        console.log("Current Scene: ", currScene);
        console.log("Current Block: ", currBlock);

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
            setSpeed(150);
            autoRunId.value++; // invalidate any pending waits
            cancelPendingAuto();
        }

    });




    //nex function to chang scene index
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

            if(activeBlockIndex.value !== null){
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

        isLoading.value = 'Exiting';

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

    @keyframes zoomInOut {
        0%, 100% {
            transform: scale(1);
        }
        50% {
            transform: scale(1.15);
        }
    }

    .animate-zoom {
    animation: zoomInOut 0.8s ease-in-out 4;
    }


</style>