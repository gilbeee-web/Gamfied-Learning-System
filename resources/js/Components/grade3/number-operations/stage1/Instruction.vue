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
                        <img 
                            :src="multiplication_logo[0].img" 
                            :alt="multiplication_logo[0].id" 
                            class="object-contain w-80 md:w-70 lg:w-150 h-auto"
                        >
                    </div>
                </div>


                <!-- Scene 2:  multiplicationReview-->
                <div 
                    class="flex-1 flex justify-center" 
                    v-if="currentScene === 'multiplicationReview' && !highlightNpc"
                >
                    <div class="absolute top-[25%] w-full flex justify-center items-center z-99" v-if="lineIndex >= 3">
                        <img 
                            v-if="lineIndex === 3"
                            :src="multiplication_review[2].img" 
                            :alt="multiplication_review[2].id" 
                            class="object-contain w-95 lg:w-210 h-auto"
                        >

                        <img 
                            v-else
                            :src="multiplication_review[3].img" 
                            :alt="multiplication_review[3].id" 
                            class="object-contain w-95 lg:w-210 h-auto"
                        >
                    </div>
                    

                    <div class="relative overflow-visible">
                        <img :src="container" alt="Container" class="w-105 md:w-100 lg:w-200 h-40 lg:h-95">

                        <div class="absolute top-[-1rem] lg:top-[-2rem] w-full flex justify-center" v-if="lineIndex >= 2">
                            <img :src="multiplication_reviewExample" alt="" class="object-contain max-w-[150px] lg:max-w-[300px]">
                        </div>

                        <div 
                            class="absolute inset-0 w-full flex justify-center items-center"
                        >

                            <img 
                                :src="multiplication_review[0].img" 
                                alt="" 
                                :class="[
                                    'object-contain max-w-[300px] lg:max-w-[350px] lg:max-w-[600px] h-auto',
                                    lineIndex >= 3 ? 'opacity-50' : 'opacity-100'
                                ]"
                            >
                        </div>
                    </div>
                </div>


                <!-- Scene 3: commutativeProperty -->
                <div 
                    class="flex-1 flex justify-center" 
                    v-if="currentScene === 'commutativeProperty' && !highlightNpc"
                >
                    <div class="flex flex-col gap-y-5 justify-center items-center">

                        <div>
                            <img 
                                :src="multiplication_logo[1].img" 
                                :alt="multiplication_logo[1].id" 
                                class="object-contain w-80 md:w-70 lg:w-120 h-auto"
                            >
                        </div>

                        <div v-if="lineIndex >= 1">
                            <img 
                                v-if="lineIndex === 1"
                                :src="commutativeProperty[0].img" 
                                :alt="commutativeProperty[0].id" 
                                class="object-contain w-100 md:w-90 lg:w-200 h-auto"
                            >

                            <img 
                                v-else
                                :src="commutativeProperty[0].img" 
                                :alt="commutativeProperty[0].id" 
                                class="object-contain w-100 md:w-90 lg:w-200 h-auto"
                            >
                        </div>

                        
                    </div>
                </div>

                <!-- Scene 4: distributiveProperty -->
                <div 
                    class="flex-1 flex justify-center" 
                    v-if="currentScene === 'distributiveProperty' && !highlightNpc"
                >
                    <div class="flex justify-center items-center">

                        <div v-if="currentBlock.id === 'intro'">
                            <img 
                                :src="multiplication_logo[2].img" 
                                :alt="multiplication_logo[2].id" 
                                class="object-contain w-80 md:w-70 lg:w-120 h-auto"
                            >
                        </div>

                        <div v-else-if="currentBlock.id === 'firstExample'">
                            <img 
                                v-if="lineIndex === 0"
                                :src="distributiveProperty[0].img" 
                                :alt="distributiveProperty[0].id" 
                                class="object-contain w-60 lg:w-100 h-auto"
                            >

                            <img 
                                v-else
                                :src="distributiveProperty[0].equation_img[lineIndex -1]" 
                                :alt="distributiveProperty[0].id" 
                                class="object-contain h-auto"
                                :class="lineIndex === 1 ? 'w-60 lg:w-100' : 'w-80 lg:w-190'"
                            >
                        </div>


                        <div v-else-if="currentBlock.id === 'secondExample'">
                            <img 
                                :src="distributiveProperty[1].equation_img[lineIndex]" 
                                :alt="distributiveProperty[1].id" 
                                class="object-contain w-60 lg:w-190 h-auto"
                            >
                        </div>

                        
                    </div>
                </div>


                <!-- Scene 5: associativeProperty -->
                <div 
                    class="flex-1 flex justify-center" 
                    v-if="currentScene === 'associativeProperty' && !highlightNpc"
                >
                    <div class="flex justify-center items-center">

                        <div v-if="currentBlock.id === 'intro'">
                            <img 
                                :src="multiplication_logo[3].img" 
                                :alt="multiplication_logo[3].id" 
                                class="object-contain w-70 lg:w-120 h-auto"
                            >
                        </div>

                        <div v-else>

                            <div class="flex flex-col gap-y-2 lg:gap-y-5 justify-center items-center">
                                <img 
                                    v-if="lineIndex >= 0"
                                    :src="currentBlock.id === 'firstExample' ? associativeProperty[0].img : associativeProperty[1].img" 
                                    :alt="currentBlock.id === 'firstExample' ? associativeProperty[0].id : associativeProperty[1].id" 
                                    class="object-contain w-50 lg:w-100 h-auto"
                                >

                                <img 
                                    v-if="lineIndex >= 1"
                                    :src="
                                        currentBlock.id === 'firstExample' ? 
                                        associativeProperty[0].equation_img[0] 
                                        : associativeProperty[1].equation_img[0]
                                    " 
                                    :alt="
                                        currentBlock.id === 'firstExample' ? 
                                        associativeProperty[0].id
                                        :associativeProperty[1].id
                                    " 
                                    class="object-contain w-80 lg:w-150 h-auto"
                                    :class="lineIndex >= 2 ? 'opacity-50' : 'opacity-100'"
                                >


                                <img 
                                    v-if="lineIndex >= 1"
                                    :src="
                                        currentBlock.id === 'firstExample' ? 
                                        associativeProperty[0].equation_img[1] 
                                        : associativeProperty[1].equation_img[1]
                                    " 
                                    :alt="
                                        currentBlock.id === 'firstExample' ? 
                                        associativeProperty[0].id
                                        :associativeProperty[1].id
                                    " 
                                    class="object-contain w-80 lg:w-150 h-auto"
                                    :class="lineIndex === 1 ? 'opacity-50' : 'opacity-100'"
                                >

                                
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
            id: "all_logo",
            img: "/images/grade3/lessons/multiplication-intermediate/allProperty-logo.png"
        },
        {
            id: "commutativeProperty_logo",
            img: "/images/grade3/lessons/multiplication-intermediate/commutative-logo.png"
        },
        {
            id: "distributive_logo",
            img: "/images/grade3/lessons/multiplication-intermediate/distributive-logo.png"
        },
        {
            id: "associative_logo",
            img: "/images/grade3/lessons/multiplication-intermediate/associative-logo.png"
        },
    ];

    const multiplication_reviewExample = '/images/grade3/lessons/multiplication-intermediate/multiplication-review/equation-1.png';
    const multiplication_review = [
        {
            id: "sandwich-tray",
            img: "/images/grade3/lessons/multiplication-intermediate/multiplication-review/sandwich-tray.png"
        },
        {
            id: "equation-1",
            img: "/images/grade3/lessons/multiplication-intermediate/multiplication-review/equation-1.png"
        },
        {
            id: "equation-2",
            img: "/images/grade3/lessons/multiplication-intermediate/multiplication-review/equation-2.png"
        },
        {
            id: "equation-3",
            img: "/images/grade3/lessons/multiplication-intermediate/multiplication-review/equation-3.png"
        },
    ];
    

    const commutativeProperty = [
        {
            id: "example-1",
            img: "/images/grade3/lessons/multiplication-intermediate/commutative/example-1.png"
        },
        {
            id: "example-2",
            img: "/images/grade3/lessons/multiplication-intermediate/commutative/example-2.png"
        },
    ];


    const distributiveProperty = [
        {
            id: "firstExample",
            img: "/images/grade3/lessons/multiplication-intermediate/distributive/example-1.png",
            equation_img: [
                "/images/grade3/lessons/multiplication-intermediate/distributive/firstExample/equation-1.png",
                "/images/grade3/lessons/multiplication-intermediate/distributive/firstExample/equation-2.png",
                "/images/grade3/lessons/multiplication-intermediate/distributive/firstExample/equation-3.png",
                "/images/grade3/lessons/multiplication-intermediate/distributive/firstExample/equation-4.png",
            ]
        },

        {
            id: "secondExample",
            img: "",
            equation_img: [
                "/images/grade3/lessons/multiplication-intermediate/distributive/secondExample/equation-1.png",
                "/images/grade3/lessons/multiplication-intermediate/distributive/secondExample/equation-2.png",
                "/images/grade3/lessons/multiplication-intermediate/distributive/secondExample/equation-3.png",
                "/images/grade3/lessons/multiplication-intermediate/distributive/secondExample/equation-4.png",
            ]
        },
    ];


    const associativeProperty = [
          {
            id: "firstExample",
            img: "/images/grade3/lessons/multiplication-intermediate/associative/example-1.png",
            equation_img: [
                "/images/grade3/lessons/multiplication-intermediate/associative/firstExample/equation-1.png",
                "/images/grade3/lessons/multiplication-intermediate/associative/firstExample/equation-2.png",
            ]
        },

        {
            id: "secondExample",
            img: "/images/grade3/lessons/multiplication-intermediate/associative/example-2.png",
            equation_img: [
                "/images/grade3/lessons/multiplication-intermediate/associative/secondExample/equation-1.png",
                "/images/grade3/lessons/multiplication-intermediate/associative/secondExample/equation-2.png",
            ]
        },
    ]




    //local variable section:
    const isPauseStage = ref(false);
    const lesson_id = 8;
    const star_earned = 0;
    const status = ref("instruction_start");
    const {saveLessonProgress, getInstructionProgress, saveInstructionProgress} = useStageForm();


    //getting script variable
    const { t,tm,te } = useI18n();
    const SCRIPT_KEY = 'grade3.numberOperation.stage1';
    const script = tm(SCRIPT_KEY);

    console.log("script: ", script);

    // Define global scene order 
    const sceneOrder = ['intro','multiplicationReview','commutativeProperty','distributiveProperty', 'associativeProperty'];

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
        }else if(currScene === 'multiplicationReview'){
            if(li === 0){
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

        console.log("Grade 3: Stage 1!");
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