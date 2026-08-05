<template>
    <StageLayout 
        :background="geometryMeasurement_bg"  
        :avatar="props.profile_pic" 
        :username="props.username"
        :total-star="props.totalStar"
        @click-menu="handlePauseDisplay('pause')"
    >

        <div class="absolute lg:top-[-2rem] left-5" v-if="isReadyToBack">
            <button @click="backToInstruction" class="cursor-pointer">
                <img :src="prevBtn" alt="" class="object-contain w-10 lg:w-20 h-auto">
            </button>
        </div>

        <div class="absolute lg:top-[-2rem] right-5" v-if="isReadyToSkip">
            <button @click="skipInteractivity" class="cursor-pointer">
                <img :src="skipBtn" alt="" class="object-contain w-10 lg:w-20 h-auto">
            </button>
        </div>

        <div class="h-full w-full flex flex-col mt-5 md:mt-5 lg:mt-10 tab:mt-[8%]">
        
            <!-- Main content fills the rest and can scroll -->
            <div class="flex-1 flex">

                <div 
                    class="flex-1 flex justify-center" 
                    v-if="currentScene !== 'intro' && !highlightNpc"
                >
                
                    <div class="w-full flex justify-center gap-x-5" v-if="questionImage[questionIndex]">
                        <div>
                            <img :src="hourTextMissing" alt="" class="object-contain w-25 lg:w-50 h-auto" v-if="!isCorrect">
                            <img :src="questionImage[questionIndex].correctImg" alt="" class="object-contain w-25 lg:w-50 h-auto" v-else>
                        </div>
                        
                        <img :src="questionImage[questionIndex].img" alt="" class="object-contain w-35 lg:w-90 h-auto">
                    </div>
                </div>

                <!-- NPC positions -->
                <div class="flex justify-end mr-3 lg:mr-5" v-if="!highlightNpc && !feedbackHighlight">
                    <div class="flex flex-col items-center" v-if="hasQuestionData">
                        <img :src="dialogue_bubble" alt="Dialogue bubble" class="object-contain w-30 md:w-23 lg:w-35 h-auto">
                        <img :src="npc_joseph_speaking" alt="Playground" class="object-contain w-28 md:w-23 lg:w-68 h-auto" v-if="isSpeaking"/>
                        <img :src="npc_joseph" alt="Playground" class="object-contain w-28 md:w-23 lg:w-68 h-auto" v-else/>
                    </div>

                    <div v-else>
                        <img :src="npc_joseph_speaking" alt="Playground" class="object-contain w-40 md:w-37 tab:w-90 lg:w-85 h-auto" v-if="isSpeaking"/>
                        <img :src="npc_joseph" alt="Playground" class="object-contain w-40 md:w-37 lg:w-85 h-auto" v-else/>
                    </div>
                   
                </div>

                
                <div class="w-full flex justify-center mr-3 lg:mr-5" v-if="highlightNpc && !feedbackHighlight">
                    <img :src="npc_joseph_speaking" alt="Playground" class="object-contain w-40 md:w-37 lg:w-85 h-auto" v-if="isSpeaking"/>
                    <img :src="npc_joseph" alt="Playground" class="object-contain w-40 md:w-37 lg:w-85 h-auto" v-else/>
                </div>    

            </div>
            <div class="shrink-0">
                <DialogueContainer :dialogue="text" @click-next="onNext" :isFeedback="feedbackHighlight"  v-if="!hasQuestionData"/>
                <ChoicesContainer 
                    :is-waiting="isWaiting"
                    :choices="question_data.choices"
                    :attempt="attempt"
                    :wrongKey="wrongAnswer"
                    @click-next="handleChoice"
                    v-if="hasQuestionData && !feedbackHighlight"
                />

            </div>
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
                    <img :src="crossBtn" alt="" class="object-contain w-10 h-auto">
                </button>
            </div>

            <div class="flex w-full justify-center items-center mt-[10%]">

                <!-- if meron feedback image nasa dulo npc then left side the hint image -->
                <div 
                    v-if="feedback.img" 
                    class="relative flex-1 flex justify-center items-center"
                >
                    <img :src="container" alt="Hint container" class="object-contain w-70 md:w-65 lg:w-120 h-auto">

                    <div class="absolute inset-0 flex justify-center items-center">
                        <img :src="feedback.img" alt="" class="object-contain w-35 lg:w-55 h-auto" />
                    </div>

                </div>

                <div v-if="feedback.img" class="flex justify-end mr-0 lg:mr-5">
                    <img :src="npc_joseph_speaking" alt="Playground" class="object-contain w-40 lg:w-84 h-auto" />
                </div>

                <div v-else class="w-full flex justify-center">
                    <img :src="npc_joseph_speaking" alt="Playground" class="object-contain w-40 lg:w-84 h-auto" />
                </div>
            </div>

            <div class="w-full shrink-0">
                <DialogueContainer :dialogue="text" :isFeedback="feedbackHighlight" @clickNext="onNext" v-if="!hasQuestionData || feedbackHighlight"/>
            </div>
        </div>


        <!-- <div class="fixed inset-0 bg-[rgba(0,0,0,0.5)] z-50 w-full h-full flex flex-col items-center justify-center" v-if="feedbackHighlight">
            <img :src="npc_joseph" alt="Playground" class="object-contain w-57 md:w-60 lg:w-106 h-auto" />
            <DialogueContainer :dialogue="text" :isFeedback="feedbackHighlight" @clickNext="onNext" v-if="!hasQuestionData || feedbackHighlight"/>
        </div> -->

        <div class="absolute top-5 w-full h-full flex justify-center items-center" v-if="isPauseStage">
            <PauseContainer 
                @clickResume="handlePauseDisplay('resume')" 
                @clickExit="exit"
                @update:sfxVolume="setSfxVolume"
                :sfxVol="currentSfxVol"
                :isMute="isMute"
                @toggleMute="toggleMuteBgm"
            />
        </div>

        <div v-if="isLoading">
            <LoadingContainer :status="loadingStatus"/>
        </div>

        <div v-if="isStagePartComplete">
            <NextStagePartModal 
                :stage_part="'interactivity'" 
                @clickNextStagePart="handleNextStagePart"
            />
        </div>

    </StageLayout>
</template>

<script setup>
    import { computed, onMounted, ref, watch, defineEmits,defineProps } from 'vue';
    import StageLayout from '../../../../Layouts/StageLayout.vue';  
    import ChoicesContainer from '../../../container/ChoicesContainer.vue';  
    import DialogueContainer from '../../../container/DialogueContainer.vue';
    import { useTypewriter } from '../../../../Composables/useTypeWriter';
    import { useScriptNavigator } from '../../../../Composables/useScriptNavigator';
    import { useAudioPlayer } from '../../../../Composables/useAudioPlayer';
    import useStageForm from '../../../../Composables/useStageForm';
    import PauseContainer from '../../../container/PauseContainer.vue';
    import LoadingContainer from '../../../container/LoadingContainer.vue';
    import { useI18n } from 'vue-i18n';
    import { router } from '@inertiajs/vue3';
    import { route } from 'ziggy-js';
    import Swal from 'sweetalert2';
    import NextStagePartModal from '../../../container/NextStagePartModal.vue';


    const geometryMeasurement_bg = '/images/common/backgrounds/geometry-measurement-bg.png';
    const npc_joseph = '/images/common/npc/joseph-explaining.png';
    const npc_joseph_speaking = '/images/common/npc/joseph-gif.gif';
    const skipBtn = '/images/common/buttons/nextStageBtn.png';
    const hourTextMissing = '/images/grade1/lessons/geometryMeasurement/time/clock-text-missing.png';
    const dialogue_bubble = '/images/grade1/lessons/geometryMeasurement/time/dialogue-bubble.png';
    const prevBtn = '/images/common/buttons/prevBtn.png';
    const container = '/images/common/container/demo-container.png';



    const questionImage = [
        {
            text: 'hourQuestion',
            img: '/images/grade1/lessons/geometryMeasurement/time/hour-question1.png',
            correctImg: '/images/grade1/lessons/geometryMeasurement/time/hour-question1-choice1.png'
        },
        {
            text: 'halfHourQuestion',
            img: '/images/grade1/lessons/geometryMeasurement/time/hour-question2.png',
            correctImg: '/images/grade1/lessons/geometryMeasurement/time/hour-question2-choice3.png'
        },
        {
            text: 'quarterPastHourQuestion',
            img: '/images/grade1/lessons/geometryMeasurement/time/hour-question3.png',
            correctImg: '/images/grade1/lessons/geometryMeasurement/time/hour-question3-choice3.png'
        },
          {
            text: 'quarterNextHourQuestion',
            img: '/images/grade1/lessons/geometryMeasurement/time/hour-question4.png',
            correctImg: '/images/grade1/lessons/geometryMeasurement/time/hour-question4-choice1.png'
        }
    ];



    const props = defineProps({
        profile_pic: String,
        username: String,
        totalStar: Number,
        stageStatus: String
    });

    const emit = defineEmits(['updateisInteractivityEnd', 'skipInteractivity', 'backToInstruction']);  

    const { t,tm,te } = useI18n();
    const SCRIPT_KEY = 'grade1.geometryMeasurement.stage2';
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

    const question_data = ref(null); // container of question data of the block
    const questionIndex = ref(0);
    function runCues() {
        const currScene = currentScene.value;
        const currBlock = currentBlock.value?.id ?? 'default';
        const question = currentBlock.value?.question; // use Script Navigator to get the question data of the current block

        console.log("Current Question: ", question);
        
        const li = lineIndex.value;

        //reset the value
        highlightNpc.value = false;

        if(currBlock === 'intro'){
            highlightNpc.value = true;
        }else{
            question_data.value = question;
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


    watch([sceneIndex, blockIndex, lineIndex], () => {
        console.log("Next Block: ", currentBlock.value.id);
        speak();  // if any index changes, re-speak and re-run cues
    },{ immediate: true });



    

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



    const isCorrect = ref(false);
    const attempt = ref(0);

    const feedback = ref({
        audio: null,
        text: null,
        img: null
    });
    
    const isWaiting = ref(false); // variable to prevent double click of submit

    const wrongAnswer = ref('');
    const feedbackHighlight = ref(false);


    
    const lesson_id = 2;
    const star_earned = 0;
    const status = ref("instruction_done");
    const {saveLessonProgress} = useStageForm();

    const isStagePartComplete = ref(false);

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
                
                console.log("Stage 2 geometry");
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
                        
                        try {
                            await saveLessonProgress(lesson_id, star_earned, status.value);
                        } catch (error) {
                            console.error("Error saving lesson progress:", error);
                        }finally{
                            isLoading.value = false;
                            loadingStatus.value = "Exiting";
                        }
                    }

                    console.log("END of The Interactivity!");
                    isStagePartComplete.value = true;
                    console.log("Stage 2 geometry last question true");
                    return;
                }
                console.log("Prev Question Index: ", questionIndex.value);
                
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
                if (!isTyping.value) {
                    isWaiting.value = false; // reset after audio
                    feedbackHighlight.value = false;
                    wrongAnswer.value = null;
                }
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