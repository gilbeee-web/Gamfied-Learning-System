<template>

    <StageLayout
        :background="numberOperations_bg"  
        :avatar="props.profile_pic" 
        :username="props.username"
        :total-star="props.totalStar"
        @click-menu="handlePauseDisplay('pause')"
    >
        
        <div class="absolute left-5" v-if="isReadyToBack">
            <button @click="backToInstruction" class="cursor-pointer">
                <img :src="prevBtn" alt="" class="object-contain w-10 lg:w-20 h-auto">
            </button>
        </div>

        <div class="absolute right-5" v-if="isReadyToSkip">
            <button @click="skipInteractivity" class="cursor-pointer">
                <img :src="skipBtn" alt="" class="object-contain w-10 lg:w-20 h-auto">
            </button>
        </div>


        <div class="h-full w-full flex flex-col mt-5 md:mt-5 lg:mt-10">

            <!-- Main content fills the rest and can scroll -->
            <div class="flex-1 flex">

                <!-- scene 1: with data-->
                 <div 
                    class=" flex-1 flex justify-center items-center"
                    v-if="currentScene !== 'intro' && !highlightNpc"
                >

                    <div class="relative">
                        <img :src="container" alt="Container" class="w-95 lg:w-220 h-auto">  


                        <div class="absolute top-[-1rem] lg:top-[-2rem] w-full flex justify-center items-center">
                            <img 
                                v-if="!isCorrect"
                                :src="currentBlock.id === 'equalSharing' ? questionImage[0].equation : questionImage[1].equation" 
                                :alt="questionImage[0].id"
                                class="object-contain w-[150px] lg:w-[300px] h-auto"
                            >

                            <img 
                                v-else
                                :src="currentBlock.id === 'equalSharing' ? questionImage[0].equation_answer : questionImage[1].equation_answer" 
                                :alt="questionImage[0].id"
                                class="object-contain w-[150px] lg:w-[300px] h-auto"
                            >
                        </div>

                        <div class="absolute inset-0 flex flex-col gap-y-5 justify-center items-center">
                            
                            <div class="flex justify-center items-center" v-if="!isCorrect">
                                <img 
                                    :src="currentBlock.id === 'equalSharing' ? questionImage[0].img : questionImage[1].img" 
                                    :alt="questionImage[0].id"
                                    class="object-contain lg:w-[200px] h-auto"
                                    :class="currentBlock.id === 'equalSharing' ? 'w-[100px]' : 'w-[70px]'"
                                >
                            </div>

                            <div class="">
                                <img 
                                    v-if="!isCorrect"
                                    :src="currentBlock.id === 'equalSharing' ? questionImage[0].img_question : questionImage[1].img_question" 
                                    alt="Question answer container"
                                    class="object-contain lg:w-[400px] h-auto"
                                    :class="currentBlock.id === 'equalSharing' ? 'w-[150px]' : 'w-[170px]'"
                                >


                                <img 
                                    v-else
                                    :src="currentBlock.id === 'equalSharing' ? questionImage[0].img_answer : questionImage[1].img_answer" 
                                    alt="Question answer container"
                                    class="object-contain lg:w-[400px] h-auto" 
                                    :class="currentBlock.id === 'equalSharing' ? 'w-[150px]' : 'w-[180px]'"
                                >
                            </div>
                        </div>
                        

                    </div>

                </div>









                <!-- NPC positions -->
                <div class="flex justify-end mr-3 lg:mr-5" v-if="!highlightNpc && !feedbackHighlight">

                    <div class="flex flex-col items-center" v-if="hasQuestionData">
                        <img :src="dialogue_bubble" alt="Dialogue bubble" class="object-contain w-25 lg:w-40 h-auto">
                        <img :src="npc_ana_speaking" alt="Playground" class="object-contain w-27 lg:w-71 h-auto" v-if="isSpeaking"/>
                        <img :src="npc_ana" alt="Playground" class="object-contain w-27 lg:w-71 h-auto" v-else />
                    </div>

                    <div v-else>
                        <img :src="npc_ana_speaking" alt="Playground" class="object-contain w-43 md:w-41 lg:w-93 h-auto" v-if="isSpeaking" />
                        <img :src="npc_ana" alt="Playground" class="object-contain w-43 md:w-41 lg:w-93 h-auto" v-else/>
                    </div>
                    
                </div>

                <div class="w-full flex justify-center mr-3 lg:mr-5" v-if="highlightNpc && !feedbackHighlight">
                    <img :src="npc_ana_speaking" alt="Playground" class="object-contain w-43 md:w-41 lg:w-93 h-auto" v-if="isSpeaking"/>
                    <img :src="npc_ana" alt="Playground" class="object-contain w-43 md:w-41 lg:w-93 h-auto" v-else />
                </div>

            </div>


            <div class="shrink-0">
                <DialogueContainer :dialogue="text" @click-next="onNext" :isFeedback="feedbackHighlight"  v-if="!hasQuestionData"/>
                <ChoicesContainer 
                    :is-waiting="isWaiting"
                    :choices="question_data.choices"
                    :attempt="attempt"
                    @click-next="handleChoice"
                    v-if="hasQuestionData && !feedbackHighlight"
                />
            </div>


        </div>

        <div class="absolute top-5 w-full h-full flex justify-center items-center" v-if="isPauseStage">
            <PauseContainer 
                @clickResume="handlePauseDisplay('resume')" 
                @clickExit="exit"
                @update:sfxVolume="setSfxVolume"
                :sfxVol="currentSfxVol"
                :is-mute="isMute"
                @toggleMute="toggleMuteBgm"
            />
        </div>


        <div 
            v-if="feedbackHighlight"
            class="fixed inset-0 w-screen h-screen bg-[rgba(0,0,0,0.5)] z-[9999] flex flex-col items-center justify-center"
        >

            <div class="absolute top-4 right-4 z-[200] ">
                <button 
                    @click="stopFeedback"
                    class="transition-transform duration-200 hover:scale-110 cursor-pointer"
                >
                    <img :src="crossBtn" alt="" class="object-contain w-8 lg:w-10 h-auto">
                </button>
            </div>

            <div class="flex w-full h-full justify-center items-center mt-[10%]">
                <div 
                    v-if="feedback.img" 
                    class="relative flex-1 flex justify-center items-center"
                >
                    <img :src="container" alt="Hint container" class="object-contain w-65 lg:w-120 h-auto">

                    <div class="absolute inset-0 flex justify-center items-center">
                        <img :src="feedback.img" alt="" class="object-contain w-35 lg:w-55 h-auto" />
                    </div>

                </div>

                <div v-if="feedback.img" class="flex justify-end mr-0 lg:mr-5">
                    <img :src="npc_ana_speaking" alt="Playground" class="object-contain w-43 md:w-41 lg:w-93 h-auto" />
                </div>

                <div v-else class="w-full flex justify-center">
                    <img :src="npc_ana_speaking" alt="Playground" class="object-contain w-43 md:w-41 lg:w-93 h-auto" />
                </div>
            </div>

            <div class="w-full shrink-0">
                <DialogueContainer :dialogue="text" :isFeedback="feedbackHighlight" @clickNext="onNext" v-if="!hasQuestionData || feedbackHighlight"/>
            </div>
        </div>


        <div v-if="isLoading">
            <LoadingContainer :status="loadingStatus"/>
        </div>

        <div v-if="isStagePartComplete">
            <NextStagePartModal 
                :stage_part="'interactivity'" 
                @clickNextStagePart="handleNextStagePart"
                :npc_display="npc_ana"
            />
        </div>


    </StageLayout>



</template>

<script setup>
    import { computed, onMounted, ref, watch, defineEmits,defineProps } from 'vue';
    import StageLayout from '../../../../Layouts/StageLayout.vue';
    import DialogueContainer from '../../../container/DialogueContainer.vue';
    import useStageForm from '../../../../Composables/useStageForm';
    import PauseContainer from '../../../container/PauseContainer.vue';
    import ChoicesContainer from '../../../container/ChoicesContainer.vue';
    import { useAudioPlayer } from '../../../../Composables/useAudioPlayer';
    import { useTypewriter } from '../../../../Composables/useTypeWriter';
    import { useLineAwait } from '../../../../Composables/useLineAwait';
    import { useScriptNavigator } from '../../../../Composables/useScriptNavigator';
    import LoadingContainer from '../../../container/LoadingContainer.vue';
    import { useI18n } from 'vue-i18n';
    import { router } from '@inertiajs/vue3';
    import { route } from 'ziggy-js';
    import NextStagePartModal from '../../../container/NextStagePartModal.vue';
    import Swal from 'sweetalert2';


    const props = defineProps({
        profile_pic: String,
        username: String,
        totalStar: Number,
        stageStatus: String
    });


    const emit = defineEmits(['updateisInteractivityEnd', 'skipInteractivity', 'backToInstruction']);

    //image section
    const numberOperations_bg = '/images/common/backgrounds/number-operations-bg.png';
    const npc_ana = '/images/common/npc/ana-explaining.png';
    const npc_ana_speaking = '/images/common/npc/ana-gif.gif';
    const dialogue_bubble = '/images/grade1/lessons/geometryMeasurement/2dShapes/right-answer-bubble.png';
    const skipBtn = '/images/common/buttons/nextStageBtn.png';
    const prevBtn = '/images/common/buttons/prevBtn.png';
    const container = '/images/grade2/lessons/division/container.png'; 


    //question image section:

    const questionImage = [
        {
            id: "equalSharingQuestion",
            img: "/images/grade2/lessons/division/interactivity/equalSharingQuestion/cupcake-question.png",
            img_question: "/images/grade2/lessons/division/interactivity/equalSharingQuestion/empty-tray.png",
            img_answer: "/images/grade2/lessons/division/interactivity/equalSharingQuestion/cupcake-answer.png",
            equation: "/images/grade2/lessons/division/interactivity/equalSharingQuestion/equationQuestion.png",
            equation_answer: "/images/grade2/lessons/division/interactivity/equalSharingQuestion/equationCorrect.png"
        },
        {
            id: "repeatedSubtractionQuestion",
            img: "/images/grade2/lessons/division/interactivity/repeated-subtraction/donut-question.png",
            img_question: "/images/grade2/lessons/division/interactivity/repeated-subtraction/empty-tray-question.png",
            img_answer: "/images/grade2/lessons/division/interactivity/repeated-subtraction/donut-answer.png",
            equation: "/images/grade2/lessons/division/interactivity/repeated-subtraction/equationQuestion.png",
            equation_answer: "/images/grade2/lessons/division/interactivity/repeated-subtraction/equationCorrect.png"
        }
    ];





    //script/dialogue setup section:
    const { t,tm,te } = useI18n();
    const SCRIPT_KEY = 'grade2.numberOperation.stage2';
    const script = tm(SCRIPT_KEY);
   
    console.log("Interactivity Script: ", script);
    const sceneOrder = ['interactivity'];


    const { 
        // state
        sceneIndex, blockIndex, lineIndex,
        currentScene, currentBlock, currentLine, lines, blocks, questions,

        //actions
        next, resetScene 
    } = useScriptNavigator(script, sceneOrder);


    const { text, isTyping, isPaused, speed, play, pause, resume, skip, setSpeed } = useTypewriter(60); // typing effect
    const { load, playAudio, stopAudio, pauseAudio, onEndedOnce, setVolume,isPlaying } = useAudioPlayer(); // audio player

    
    const highlightNpc = ref(false);


    const lesson_id = 9; // change this to lesson id of this lesson - place value
    const star_earned = 0;
    const status = ref("instruction_done");
    const {saveLessonProgress} = useStageForm();



    const question_data = ref(null); // container of question data of the block
    const questionIndex = ref(0);

    //visualization section
    function runCues() {
        const currScene = currentScene.value;
        const currBlock = currentBlock.value?.id ?? 'default';
        const question = currentBlock.value?.question; // use Script Navigator to get the question data of the current block
        const li = lineIndex.value;

        console.log("Current Question: ", question);
        
        //reset the value
        highlightNpc.value = false;

        if(currBlock === 'intro'){
            highlightNpc.value = true;
        }else{
            question_data.value = question;
        }
    }


    //initialize the text and audio from the script 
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


    function speak() {
        const line = currentText.value;
        const lineAudio = currentAudio.value;

        if (!line){
            stopAudio();
            return;
        }

        play(line);   // from useTypewriter

        if(lineAudio){
            load?.(lineAudio);
            playAudio?.();
        }else{
            stopAudio?.();
        }
                          
        runCues(); 
    }



    //watching or monitor the next block, line or scene
    watch([sceneIndex, blockIndex, lineIndex], () => {
        console.log("Next Block: ", currentBlock.value.id);
        speak();  // if any index changes, re-speak and re-run cues
    },{ immediate: true });


    
    //initializing the intro transitioning to question
    const hasQuestionData = ref(false);
    function onNext() {
        stopAudio?.(); //stop audio
        if (isTyping.value) {    //check if still typing
            skip();     // fast-forward the typing
            return;
        }

        if(question_data.value){
            console.log("Raw Question Data: ", question_data.value);
            hasQuestionData.value = true;
        }else{
            next(); // move to the next line
        }
    }



    //variable initialization for handling the answer
    const isCorrect = ref(false);
    const attempt = ref(0);
    
    const isWaiting = ref(false); // variable to prevent double click of submit

    const feedbackHighlight = ref(false);
    const feedback = ref({
        audio: null,
        text: null,
        img: null
    });



    const isStagePartComplete = ref(false);
    //handling the answer of the student -> checking if correct or not and giving feedback
    const handleChoice = (key) => {
        if (!key) {
            return;
        }

        console.log("Selected choice key:", key);

        if (isTyping.value) {
            skip();
        }
        if (isWaiting.value) {
            return;
        }

        if (key === question_data.value.correct) {
            
            //if correct
            isWaiting.value = true;
            isCorrect.value = true;
            attempt.value = 0;

            feedback.value = question_data.value.feedback.correct.audio;
            console.log("Feedback (correct): ", question_data.value.feedback.correct.audio);

            // play correct feedback audio
            load?.(feedback.value);
            playAudio?.();
            play(text.value);

            // wait until audio ends before proceeding
            onEndedOnce(async () => {
                
                let isLastQuestion = false;

                if(questionIndex.value >= questionImage.length - 1){
                    isLastQuestion = true;
                }

                if(isLastQuestion){
                    status.value = "interactivity_done";
                    isLoading.value = true;
                    loadingStatus.value = "Saving progress";

                    // saving progress
                    if (props.stageStatus !== 'completed') {
                        console.log("Saving Student Progress...");
                        try {
                            await saveLessonProgress(lesson_id, star_earned, status.value);
                        } catch (error) {
                            console.error("Error saving lesson progress:", error);
                        }finally{
                            isLoading.value = false;
                            loadingStatus.value = "Exiting";
                        }
                    }

                    isStagePartComplete.value = true;
                    return;
                }
                hasQuestionData.value = false;
                question_data.value = null;
                isCorrect.value = false;
                isWaiting.value = false; // reset

                questionIndex.value++;
                next();
            });
        } else {
            //if wrong
            attempt.value++;
            isWaiting.value = true;

            console.log("Attempt: ", attempt.value, "/", question_data.value.feedback.hints.audio.length);

            const audioIndex = (attempt.value - 1) % question_data.value.feedback.hints.audio.length;

            feedbackHighlight.value = true;
            

            feedback.value = {
                audio: question_data.value.feedback.hints.audio[audioIndex],
                text: question_data.value.feedback.hints.text[audioIndex],
                img: question_data.value.feedback.hints.img[audioIndex]
            };


            // play hint feedback audio
            load?.(feedback.value.audio);
            playAudio?.();
            play(feedback.value.text);

            // wait until audio ends before resetting flags
            onEndedOnce(() => {
                const interval = setInterval(() => {
                    if (!isTyping.value) {
                        clearInterval(interval);
                        isWaiting.value = false;
                        feedbackHighlight.value = false;
                    }
                }, 1000);
            });
        }
    };

    function handleNextStagePart() {
        isStagePartComplete.value = false;
        emit('updateisInteractivityEnd');
    }

    const crossBtn = '/images/common/buttons/crossBtn.png';
    const stopFeedback = () => {
        // stop typing if still typing
        if (isTyping.value) {
            skip();           // fast-forward typing animation
        }

        // stop audio if playing
        stopAudio?.();         // stop wrong-answer feedback audio

        // reset states
        isWaiting.value = false;
        feedbackHighlight.value = false;

        console.log("Feedback stopped.");
    };


    //pause function
    const isPauseStage = ref(false);
    const handlePauseDisplay = (action) => {
        if(action === 'pause'){
            isPauseStage.value = true;
            pause();
            pauseAudio();
            
        }else if(action === 'resume'){
            window.bgm.volume = 0.1;
            isPauseStage.value = false;
            if(isTyping.value){
                playAudio?.();
                resume();
            }
        }
    }



    //monitoring if there is changes on pause to stop talking and monitor speaking overall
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

    
    //volume adjustment function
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


    //exit function
    const isLoading = ref(false);
    const loadingStatus = ref("Exiting");
    const exitIcon = '/images/common/npc/exit-icon.png';
    const exit = async () => {

        const result = await Swal.fire({
            title: 'Exit the Game?',
            text: "Are you sure you want to leave now? Your current progress might not be saved.",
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
            try{
                console.log("Saving progress: ", status.value);

             await saveLessonProgress(lesson_id, star_earned, status.value);   
            }catch(error){
                console.error("Error saving lesson progress:", error);
            }
        }

        setTimeout(()=>{
            isLoading.value = false;
            router.visit(route('student.index'));
        }, 3000);
    }




    const isReadyToBack = ref(false);
    const isReadyToSkip = ref(false);
    onMounted(() => {
        window.bgm.volume = 0.1;
        console.log("Page Status: ", props.stageStatus);
        if(props.stageStatus === 'completed' || props.stageStatus === 'interactivity_done'){
            isReadyToSkip.value = true;
        }

        if(props.stageStatus === 'instruction_done' || props.stageStatus === 'completed' || props.stageStatus === 'interactivity_done'){
            isReadyToBack.value = true;
        }
    });



    const currentPage = 'interactivity';
    const skipInteractivity = () => {
        emit('skipInteractivity', currentPage);
    }


    const backToInstruction = () =>{
        emit('backToInstruction');
    }	







</script>