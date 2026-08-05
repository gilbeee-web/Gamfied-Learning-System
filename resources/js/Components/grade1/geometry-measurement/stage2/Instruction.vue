<template>
    
    <StageLayout 
        :background="geometryMeasurement_bg" 
        :username="props.username" 
        :avatar="props.profile_pic" 
        :total-star="props.totalStar"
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
        
            <!-- Main content fills the rest and can scroll -->
            <div class="flex-1 flex">

                <!-- Content NPC describing -->

                <!-- Scene 1 -->
                <div 
                    class=" flex-1 flex justify-center" 
                    v-if="currentScene === 'intro' && !highlightNpc"
                >
                    <div class="w-full flex justify-center">
                        <img :src="clock_plain" alt="" class="object-contain w-45 md:w-40 lg:w-90 h-auto">
                    </div>
                </div>

                <!-- Scene 2 -->
                <div 
                    class=" flex-1 flex justify-center" 
                    v-if="currentScene === 'clockParts' && !highlightNpc"
                >
                    <div class="w-full flex justify-center">
                        <img :src="clockParts[clock_index].part_img" alt="" class="object-contain w-45 md:w-40 lg:w-90 h-auto">
                    </div>
                </div>


                <!-- Scene 3 -->
                <div 
                    class=" flex-1 flex justify-center" 
                    v-if="currentScene === 'readingHour' && !highlightNpc"
                >
                
                    <div class="w-full flex justify-center gap-x-5">
                        <div v-if="isShowHourText">
                            <img :src="hourTextMissing" alt="" class="object-contain w-25 lg:w-50 h-auto" v-if="isShowHourText && isGuessHourText">
                            <img :src="readingHour[clock_index].hour_text" alt="" class="object-contain w-25 md:w-20 lg:w-50 h-auto" v-else>
                        </div>
                        
                        <img :src="readingHour[clock_index].hour_img" alt="" class="object-contain w-45 md:w-40 md:w-40 lg:w-90 h-auto">
                    </div>
                </div>

                <!-- Scene 4 -->
                <div 
                    class=" flex-1 flex justify-center" 
                    v-if="currentScene === 'readingHalfHour' && !highlightNpc"
                >
                
                    <div class="w-full flex justify-center gap-x-5">
                        <div v-if="isShowHourText">
                            <img :src="hourTextMissing" alt="" class="object-contain w-25 lg:w-50 h-auto" v-if="isShowHourText && isGuessHourText">
                            <img :src="readingHalfHour[clock_index].hour_text" alt="" class="object-contain w-25 md:w-20 lg:w-50 h-auto" v-else>
                        </div>
                        
                        <img :src="readingHalfHour[clock_index].hour_img" alt="" class="object-contain w-45 md:w-40 lg:w-90 h-auto">
                    </div>
                </div>

                 <!-- Scene 4 -->
                <div 
                    class=" flex-1 flex justify-center" 
                    v-if="currentScene === 'readingQuarterHour' && !highlightNpc"
                >
                
                    <div class="w-full flex justify-center gap-x-5">
                        <div v-if="isShowHourText">
                            <img :src="hourTextMissing" alt="" class="object-contain w-25 lg:w-50 h-auto" v-if="isShowHourText && isGuessHourText">
                            <img :src="readingQuarterHour[clock_index].hour_text" alt="" class="object-contain w-25 md:w-20 lg:w-50 h-auto" v-else>
                        </div>
                        
                        <img :src="readingQuarterHour[clock_index].hour_img" alt="" class="object-contain w-45 md:w-40 lg:w-90 h-auto">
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
                <DialogueContainer :dialogue="text" :is-instruction="true" @clickNext="onNext" @clickReplay="replayLine"/>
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

    import { computed, defineProps, nextTick, onMounted, ref, watch } from 'vue';
    import StageLayout from '../../../../Layouts/StageLayout.vue';
    import DialogueContainer from '../../../container/DialogueContainer.vue';
    import { useTypewriter } from '../../../../Composables/useTypeWriter';
    import { useAudioPlayer } from '../../../../Composables/useAudioPlayer';
    import { useScriptNavigator } from '../../../../Composables/useScriptNavigator';
    import PauseContainer from '../../../container/PauseContainer.vue';
    import LoadingContainer from '../../../container/LoadingContainer.vue';
    import { useI18n } from 'vue-i18n';
    import useStageForm from '../../../../Composables/useStageForm';
    import { route } from 'ziggy-js';
    import { router } from '@inertiajs/vue3';
    import { useLineAwait } from '../../../../Composables/useLineAwait';
    import Swal from 'sweetalert2';
    import NextStagePartModal from '../../../container/NextStagePartModal.vue';

    const geometryMeasurement_bg = '/images/common/backgrounds/geometry-measurement-bg.png';
    const npc_joseph = '/images/common/npc/joseph-explaining.png';
    const skipBtn = '/images/common/buttons/nextStageBtn.png';
    const npc_joseph_speaking = '/images/common/npc/joseph-gif.gif';

    const clock_plain = '/images/grade1/lessons/geometryMeasurement/time/clock-plain.png';
    const hourTextMissing = '/images/grade1/lessons/geometryMeasurement/time/clock-text-missing.png';

    const clockParts = [
        {
            part_name:'clock_face',
            part_img: '/images/grade1/lessons/geometryMeasurement/time/clock-highlight-circle.png'
        },
        {
            part_name:'clock_numbers',
            part_img: '/images/grade1/lessons/geometryMeasurement/time/clock-highlight-number.png'
        },
        {
            part_name:'clock_lines',
            part_img: '/images/grade1/lessons/geometryMeasurement/time/clock-highlight-lines.png'
        },
        {
            part_name:'clock_hands',
            part_img: '/images/grade1/lessons/geometryMeasurement/time/clock-highlight-hands.png'
        },
        {
            part_name:'clock_shortHand',
            part_img: '/images/grade1/lessons/geometryMeasurement/time/clock-highlight-short-hand.png'
        },
        {
            part_name:'clock_longHand',
            part_img: '/images/grade1/lessons/geometryMeasurement/time/clock-highlight-long-hand.png'
        }
    ];


    const readingHour = [
        {
            text: 'intro',
            hour_img: '/images/grade1/lessons/geometryMeasurement/time/clock-long-hand.png',
            hour_text: ''
        },

        {
            text: 'threeOclock',
            hour_img: '/images/grade1/lessons/geometryMeasurement/time/clock-3-oclock.png',
            hour_text: '/images/grade1/lessons/geometryMeasurement/time/clock-3-oclock-text.png'
        },
        {
            text: 'sevenOclock',
            hour_img: '/images/grade1/lessons/geometryMeasurement/time/clock-7-oclock.png',
            hour_text: '/images/grade1/lessons/geometryMeasurement/time/clock-7-oclock-text.png'
        },
    ];


    const readingHalfHour = [
        {
            text: 'intro',
            hour_img: '/images/grade1/lessons/geometryMeasurement/time/clock-half-hour.png',
            hour_text: ''
        },
        {
            text: 'intro_minutesNumber',
            hour_img: '/images/grade1/lessons/geometryMeasurement/time/clock-highlight-small-number.png',
            hour_text: ''
        },
        {
            text: 'sevenThirty',
            hour_img: '/images/grade1/lessons/geometryMeasurement/time/clock-730-oclock.png',
            hour_text: '/images/grade1/lessons/geometryMeasurement/time/clock-730-oclock-text.png'
        }
    ];


    const readingQuarterHour = [
        {
            text: 'intro_quarterPastHour',
            hour_img: '/images/grade1/lessons/geometryMeasurement/time/clock-415-oclock.png',
            hour_text: '/images/grade1/lessons/geometryMeasurement/time/clock-415-oclock-text.png'
        },
        {
            text: 'intro_quarterNextHour',
            hour_img: '/images/grade1/lessons/geometryMeasurement/time/clock-645-oclock.png',
            hour_text: '/images/grade1/lessons/geometryMeasurement/time/clock-645-oclock-text.png'
        }
    ]




    const props = defineProps({
        isInstructionEnd: {type: Boolean, default: false},
        profile_pic: String,
        username: String,
        totalStar: Number,
        stageStatus: String
    });

    const emit = defineEmits(['updateisIntructionEnd', 'skipInstruction']);


    //variable for saving progress
    const isPauseStage = ref(false);
    const lesson_id = 2;
    const star_earned = 0;
    const status = ref("instruction_start");
    const { saveLessonProgress, getInstructionProgress, saveInstructionProgress } = useStageForm();

    const { t,tm,te } = useI18n();
    const SCRIPT_KEY = 'grade1.geometryMeasurement.stage2';
    const script = tm(SCRIPT_KEY);

    console.log("script: ", script);

     // Define global scene order 
    const sceneOrder = ['intro', 'clockParts', 'readingHour', 'readingHalfHour', 'readingQuarterHour'];
    
    const { 
        // state
        sceneIndex, blockIndex, lineIndex,
        currentScene, currentBlock, currentLine, lines, blocks,

        //actions
        next, resetScene 
    } = useScriptNavigator(script, sceneOrder);

    const { text, isTyping, isPaused, speed, play, pause, resume, skip, setSpeed } = useTypewriter(120); // typing effect
    const { load, playAudio, stopAudio,pauseAudio, isPlaying, onEndedOnce, audioEl,checkAudioEnd, isAudioEnded, currentSrc, setVolume} = useAudioPlayer();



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


    const highlightNpc = ref(false);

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

    console.log("Audio:",currentAudio.value);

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
    

    const clock_index = ref(0);
    const isShowHourText = ref(false);
    const isGuessHourText = ref(false);

    //visual cues like a scene pattern or controller
    function runCues() {
        const currScene = currentScene.value;
        const currBlock = currentBlock.value?.id ?? 'default';
        const li = lineIndex.value;

        console.log("Current block: ",currBlock);
        console.log("CurrentBlock length: ", currentBlock.value.length);
        console.log("Line index: ", li);


        // reset defaults
        highlightNpc.value = false;
        clock_index.value = 0;
        isShowHourText.value = false;
        isGuessHourText.value = false;

        if(currScene === 'intro'){
            if(li === 0){
                highlightNpc.value = true;
            }else if(li === 1){
                highlightNpc.value = false;
            }
        }

        if(currScene === 'clockParts'){
            if(li === 1){
                clock_index.value = 1;
            }else if(li === 2){
                clock_index.value = 2;
            }else if(li === 3){
                clock_index.value = 3;
            }else if(li === 4){
                clock_index.value = 4;
            }else if(li === 5){
                clock_index.value = 5;
            }
        }

        if(currScene === 'readingHour'){
            if(li === 1){
                isShowHourText.value = true;
                clock_index.value = 1;
            }else if(li === 2){
                isShowHourText.value = true;
                isGuessHourText.value = true;
                clock_index.value = 2;
            }else if(li === 3){
                clock_index.value = 2;
                isShowHourText.value = true;
                console.log("Show hour Text: ", isShowHourText.value);
            }
        }

        if(currScene === 'readingHalfHour'){
            if(li === 2 || li === 3){
                clock_index.value = 1;
            }else if (li === 4){
                clock_index.value = 2;
            }else if (li === 5){
                clock_index.value = 2;
                isShowHourText.value = true;
            }
        }

        if(currScene === 'readingQuarterHour'){
            if(li === 1){
                isShowHourText.value = true;
            }else if (li === 2){
                clock_index.value = 1;
            }else if (li === 3){
                clock_index.value = 1;
                isShowHourText.value = true;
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

        setTimeout(()=>{
            play(line); // from useTypewriter
        }, 500);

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
        },2000);
    }




    watch([sceneIndex, blockIndex, lineIndex], () => {
        speak();  // if any index changes, re-speak and re-run cues

        if(mode.value === 'auto' && !isPauseStage.value){ //use auto advance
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
       
        // if next and the mode is auto next agad na line not double click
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

        if(isTyping.value){ //check if still typing
            skip(); // fast-forward the typing
            stopAudio?.(); //stop audio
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

            pause();
            pauseAudio();

            return;

        }else if(action === 'resume'){
            window.bgm.volume = 0.1;
            isPauseStage.value = false;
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
        console.log("Stage Status Initial: ", props.stageStatus);

        if(props.stageStatus === 'instruction_done' || props.stageStatus === 'completed' || props.stageStatus === 'interactivity_done'){
            isReadyToSkip.value = true;
            console.log("Stage Status: ", props.stageStatus, "-> ","readySkip: ", isReadyToSkip.value);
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

        setTimeout(() => {
            speak(); // speak the very first line after 2 seconds
        }, 500);
    });








    


    
    












</script>