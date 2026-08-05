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


        <div class="h-full w-full flex flex-col mt-5 md:mt-5 lg:mt-10 tab:mt-[11%]">

            <!-- Main Content -->
            <div class="flex-1 flex">

                <!-- Scene section -->

                <!-- Scene 1: intro -->
                <div 
                    class="flex-1 flex justify-center" 
                    v-if="currentScene === 'intro' && !highlightNpc"
                >
                    <div class="flex justify-center">
                        <img 
                            :src="lineIndex <= 1 ? multiplication_logo[0].img : multiplication_logo[1].img" 
                            :alt="lineIndex <= 1 ? multiplication_logo[0].id : multiplication_logo[1].id" 
                            class="object-contain w-80 md:w-70 lg:w-150 h-auto"
                        >
                    </div>
                </div>



                <!-- Scene 2:  repeatedAdditionDemo-->
                <div 
                    class="flex-1 flex justify-center" 
                    v-if="currentScene === 'repeatedAdditionDemo' && !highlightNpc"
                >

                    <div class="relative">
                        <img :src="container" alt="Container" class="w-105 md:w-100 lg:w-200 h-40 lg:h-100">


                        <div 
                            v-if="lineIndex >= 1 && lineIndex <= 5"
                            class="absolute inset-0 w-full flex flex-col gap-y-2 lg:gap-y-5 justify-center items-center"
                        >
                            <div class="px-5">
                                <img 
                                    v-if="lineIndex <= 2"
                                    :src="repeatedAddition[0].img" 
                                    :alt="repeatedAddition[0].id" 
                                    class="object-contain max-w-[350px] lg:max-w-[600px] h-auto"
                                > 

                                <img 
                                    v-else
                                    :src="repeatedAddition[1].img" 
                                    :alt="repeatedAddition[1].id" 
                                    class="object-contain max-w-[350px] lg:max-w-[600px] h-auto"
                                > 
                            </div>

                            <div 
                                v-if="lineIndex >= 3"
                                class="flex flex-col items-center lg:gap-y-5"
                            >
                                <span 
                                    class="font-extrabold text-md lg:text-[24px]"
                                    v-if="lineIndex >= 4"
                                >
                                    (Number of Trays) x (Number of Cookies)
                                </span>

                                <span 
                                    class="font-extrabold text-[#2341AE] text-[24px] lg:text-[50px]"
                                    v-if="lineIndex === 4"
                                >
                                    3 x 2
                                </span>

                                <span 
                                    class="font-extrabold text-[#2341AE] text-[24px] lg:text-[50px]"
                                    v-else-if="lineIndex === 5"
                                >
                                    3 x 2 = 6
                                </span>
                            </div>

                        </div> 

                        
                        <div 
                            v-if="lineIndex >= 7 && lineIndex <= 9"
                            class="absolute inset-0 w-full flex flex-col gap-y-2 lg:gap-y-5 justify-center items-center"
                        >
                            <div class="px-5">
                                <img 
                                    :src="repeatedAddition[2].img" 
                                    :alt="repeatedAddition[2].id" 
                                    class="object-contain max-w-[350px] lg:max-w-[600px] h-auto"
                                > 
                            </div>

                            <div 
                               
                                class="flex flex-col items-center lg:gap-y-5"
                            >
                                <span 
                                    class="font-extrabold text-[#2341AE] text-[24px] lg:text-[50px]"
                                    v-if="lineIndex === 7"
                                >
                                    3 + 3 + 3 + 3 = 12
                                </span>

                                <span 
                                    class="font-extrabold lg:text-[24px]"
                                    v-else-if="lineIndex >=8"
                                >
                                    (Number of Baskets) x (Number of Apples)
                                </span>

                                <span 
                                    class="font-extrabold text-[#2341AE] text-[24px] lg:text-[50px]"
                                    v-if="lineIndex === 9"
                                >
                                    4 x 3 = 12
                                </span>
                            </div>

                        </div>

                        
                    </div>
                </div>


                <!-- Scene 3: zeroPropertyExample -->
                <div 
                    class="flex-1 flex justify-center" 
                    v-if="currentScene === 'zeroPropertyExample' && !highlightNpc"
                >
                    <div 
                        v-if="lineIndex === 0"
                        class="flex justify-center"
                    >
                        <img 
                            :src="multiplication_logo[2].img" 
                            :alt="multiplication_logo[2].id" 
                            class="object-contain w-80 md:w-70 lg:w-150 h-auto"
                        >
                    </div>


                    <div class="relative" v-else>
                        <img :src="container" alt="Container" class="w-105 md:w-100 lg:w-200 h-40 lg:h-100">


                        <div 
                            class="absolute inset-0 w-full flex flex-col gap-y-2 lg:gap-y-5 justify-center items-center"
                        >
                            <div class="px-5">
                                <img 
                                    v-if="lineIndex <= 2"
                                    :src="zero_property[0].img" 
                                    :alt="zero_property[0].id" 
                                    class="object-contain max-w-[350px] lg:max-w-[600px] h-auto"
                                > 

                                <img 
                                    v-else
                                    :src="zero_property[1].img" 
                                    :alt="zero_property[1].id" 
                                    class="object-contain max-w-[150px] lg:max-w-[400px] h-auto"
                                > 
                            </div>

                            <div 
                                v-if="lineIndex === 2"
                                class="flex flex-col items-center gap-y-3 lg:gap-y-5"
                            >
                                <span 
                                    class="font-extrabold lg:text-[24px]"
                                >
                                    5 Trays x 0 cookies = 0 cookies
                                </span>

                                <span 
                                    class="font-extrabold text-[#2341AE] text-[24px] lg:text-[50px]"
                                >
                                    5 x 0 = 0
                                </span>
                            </div>


                            <div 
                                v-else-if="lineIndex >= 4"
                            >
                                <span 
                                    class="font-extrabold text-[#2341AE] text-[24px] lg:text-[50px]"
                                >
                                    0 x 7 = 0
                                </span>
                            </div>

                        </div> 
                    </div>
                </div>  


                <!-- Scene 3: zeroPropertyExample -->
                <div 
                    class="flex-1 flex justify-center" 
                    v-if="currentScene === 'commutativePropertyExample' && !highlightNpc"
                >
                    <div 
                        v-if="lineIndex <= 1"
                        class="flex justify-center"
                    >
                        <img 
                            :src="multiplication_logo[3].img" 
                            :alt="multiplication_logo[3].id" 
                            class="object-contain w-80 md:w-70 lg:w-150 h-auto"
                        >
                    </div>


                    <div class="relative" v-else>
                        <img :src="container" alt="Container" class="w-105 md:w-100 lg:w-200 h-40 lg:h-100">


                        <div 
                            class="absolute inset-0 w-full flex flex-col gap-y-2 lg:gap-y-5 justify-center items-center"
                        >
                            <div class="px-5">

                                <div v-if="lineIndex >= 2 && lineIndex <= 3">
                                    <img 
                                        v-if="lineIndex === 2"
                                        :src="commutative_property[0].img[0]" 
                                        :alt="commutative_property[0].id" 
                                        class="object-contain max-w-[150px] lg:max-w-[450px] h-auto"
                                    > 

                                    <img 
                                        v-else
                                        :src="commutative_property[0].img[1]" 
                                        :alt="commutative_property[0].id" 
                                        class="object-contain max-w-[55px] lg:max-w-[150px] h-auto"
                                    >
                                </div>
                                
                                <div v-else-if="lineIndex >= 4 && lineIndex <= 6">
                                     <img 
                                        v-if="lineIndex === 4"
                                        :src="commutative_property[1].img[0]" 
                                        :alt="commutative_property[1].id" 
                                        class="object-contain max-w-[150px] lg:max-w-[450px] h-auto"
                                    > 

                                    <img 
                                        v-else
                                        :src="commutative_property[1].img[1]" 
                                        :alt="commutative_property[1].id" 
                                        class="object-contain max-w-[250px] lg:max-w-[550px] h-auto"
                                    >
                                </div>
                                 
                            </div>


                            <div 
                            >
                                <div v-if="lineIndex >= 2 && lineIndex <= 3">
                                    <span class="font-extrabold text-[#2341AE] text-[24px] lg:text-[50px]">
                                        {{ lineIndex === 2 ? '2 x 4 = 8' : '4 x 2 = 8' }}
                                    </span>
                                </div>

                                <div v-if="lineIndex >= 4 && lineIndex <= 6">
                                    <span class="font-extrabold text-[#2341AE] text-[24px] lg:text-[50px]">
                                        {{ lineIndex === 4 ? '4 x 3 = 12' : '3 x 4 = 12' }}
                                    </span>
                                </div>
                            </div>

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
    const container = '/images/common/container/demo-container.png'; 



    const multiplication_logo = [
        {
            id: "multiplication_logo",
            img: "/images/grade2/lessons/multiplication/multiplication-logo.png"
        },
        {
            id: "properties",
            img: "/images/grade2/lessons/multiplication/multiplication-logo-properties.png"
        },
        {
            id: "zero_property",
            img: "/images/grade2/lessons/multiplication/multiplication-logo-zeroProperty.png"
        },
        {
            id: "commutative_property",
            img: "/images/grade2/lessons/multiplication/multiplication-logo-commutativeProperty.png"
        },
    ];


    const repeatedAddition = [
        {
            id: 'cookie-addition',
            img: '/images/grade2/lessons/multiplication/repeated-addition/cookies-addition.png'
        },
        {
            id: 'cookie-trays',
            img: '/images/grade2/lessons/multiplication/repeated-addition/cookies-3trays.png'
        },
        {
            id: 'apple-addition',
            img: '/images/grade2/lessons/multiplication/repeated-addition/apples-addition.png'
        },
    ];


    const zero_property = [
        {
            id: 'trays',
            img: '/images/grade2/lessons/multiplication/zero-property/trays.png'
        },
        {
            id: 'cupcakes',
            img: '/images/grade2/lessons/multiplication/zero-property/cupcakes.png'
        },
    ]

    const commutative_property = [
        {
            id: 'donut-group',
            img: [
                '/images/grade2/lessons/multiplication/commutative-property/donut-rows.png',
                '/images/grade2/lessons/multiplication/commutative-property/donut-col.png',
            ]
        },
        {
            id: 'cupcakes-group',
            img: [
                '/images/grade2/lessons/multiplication/commutative-property/cupcake-group.png',
                '/images/grade2/lessons/multiplication/commutative-property/cupcake-group2.png'
            ]
        },
    ]





    //local variable section:
    const isPauseStage = ref(false);
    const lesson_id = 7;
    const star_earned = 0;
    const status = ref("instruction_start");
    const {saveLessonProgress, getInstructionProgress, saveInstructionProgress} = useStageForm();


    //getting script variable
    const { t,tm,te } = useI18n();
    const SCRIPT_KEY = 'grade2.numberOperation.stage1';
    const script = tm(SCRIPT_KEY);

    console.log("script: ", script);

    // Define global scene order 
    const sceneOrder = ['intro','repeatedAdditionDemo', 'zeroPropertyExample', 'commutativePropertyExample'];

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
        }else if(currScene === 'repeatedAdditionDemo'){
            if(li === 0 || li === 6){
                highlightNpc.value = true
            }
        }else if(currScene === 'zeroPropertyExample'){
            if(li >=6){
                highlightNpc.value = true;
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
            const token = ++autoRunId.value;
            setSpeed(60);
            startAutoAdvance(token);
        }else{
            setSpeed(120);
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
        console.log("Grade 2: stage 1 instruction");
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