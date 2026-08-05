<template>
    <StageLayout
        :background="numberOperations_bg"  
        :avatar="props.profile_pic" 
        :username="props.username"
        :total-star="props.totalStar"
        @click-menu="handlePauseDisplay('pause')"
    >

        <div class="absolute left-5 top-20 z-50" v-if="isReadyToBack && !isLoading">
            <button @click="backToInteractivity" class="cursor-pointer">
                <img :src="prevBtn" alt="" class="object-contain w-10 lg:w-20 h-auto">
            </button>
        </div>

        <div class="absolute top-5 w-full h-full flex justify-center items-center z-99" v-if="isLoading">
            <LoadingContainer :status="loadingStatus"/>
        </div>

        <div class="h-full w-full flex flex-col mt-5 lg:mt-10" v-else>

            <div class="flex-1 flex">

                <div
                    class="flex-1 flex justify-center"
                    v-if="question_data.length && !highlightNpc"
                >
                    <div class="relative w-20 lg:w-30">
                        <img 
                            :src="totalQuestion_container" 
                            alt="progress background" 
                            class="object-contain w-full" 
                        >
                        <div class="absolute top-2 lg:top-3 w-full flex items-center justify-center">
                            <h1 class="text-white font-bold lg:text-2xl">{{questionIndex + 1}}/{{ question_data.length }}</h1>
                        </div>
                    </div>


                    <div class="relative">
                        <img :src="container" alt="Question Container" class="object-contain w-70 lg:w-150 h-auto">

                        <div class="absolute inset-0 flex justify-center items-center">

                            <div class="relative flex justify-center items-center w-full h-full">

                                <img :src="additionSentence_container" alt="Additio question container" class="w-60 lg:w-120 h-auto">

                                <div class="absolute inset-0 flex justify-center items-center">
                                    <h1 
                                        class="text-white font-bold px-3 text-center lg:text-2xl" 
                                        v-if="saveLanguage === 'en-US'"
                                    >
                                        <span 
                                            class="font-extrabold"
                                        >
                                            Question:
                                        </span> 
                                        {{ currentQuestion.question_text_en }}
                                    </h1>
                                    <h1 class="text-white font-bold text-center text-sm px-3 lg:text-2xl lg:px-5" v-else>
                                        <span class="font-extrabold">Tanong:</span> {{ currentQuestion.question_text_fil }}</h1>
                                </div>
                            </div>
                            
                        </div>

                    </div>                    
                </div>

                <div class="flex justify-end mr-3 lg:mr-5" v-if="!highlightNpc">
                    <div class="flex flex-col items-center" v-if="question_data">
                        <div>
                            <img 
                                :src="star_reward[score]" 
                                :key="score"  
                                alt="Star reward" class="object-contain w-30 md:w-25 lg:w-50 h-auto"
                                :class="{'star-zoom': animateStar}"
                            >
                        </div>
                    
                        <img :src="dialogue_bubble" alt="Dialogue bubble" class="object-contain w-25 md:w-20 lg:w-58 h-auto">
                        <img :src="npc_ana" alt="Playground" class="object-contain w-20 md:w-25 lg:w-45 h-auto" />
                    </div>

                    <div v-else>
                        <img :src="npc_ana_speaking" alt="Playground" class="object-contain w-43 md:w-41 lg:w-93 h-auto" v-if="isSpeaking"/>
                        <img :src="npc_ana" alt="Playground" class="object-contain w-43 md:w-41 lg:w-93 h-auto" v-else/>
                    </div>
                </div>

                <div class="w-full flex justify-center" v-else>
                    <img :src="npc_ana_speaking" alt="Playground" class="object-contain w-43 md:w-41 lg:w-93 h-auto" v-if="isSpeaking"/>
                    <img :src="npc_ana" alt="Playground" class="object-contain w-43 md:w-41 lg:w-93 h-auto" v-else/>
                </div>
            </div>


            <!-- Chat bar: sticks to bottom of viewport when scrolling -->
            <div class="shrink-0">
                <AssessmentChoiceContainer 
                    :choices="currentChoices" 
                    @click-submit="nextQuestion" 
                    :attempt="attempt" 
                    :showChoiceImg="false"
                    :showChoiceText="true"
                    :wrong-answer-id="wrongAnswerId"
                    v-if="isStartAssessment"
                />
                <DialogueContainer :dialogue="text" @click-next="onNext" v-if="!isStartAssessment"/>
            </div>
        </div>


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

        <div class="absolute top-5 w-full h-full flex justify-center items-center" v-if="isStageComplete">
            <LevelCompleteContainer 
                @clickReplay="goReplay" 
                @clickNextStage="goToNextStage"
                @clickHome="goHome"
            />
        </div>

        <div class="absolute top-5 w-full h-full flex justify-center items-center" v-if="isClaimStar">
            <StarReward />
        </div>




    </StageLayout>
</template>

<script setup>
    import { ref, defineEmits, defineProps,computed, onMounted, watch, nextTick } from 'vue';
    import StageLayout from '../../../../Layouts/StageLayout.vue';
    import { useScriptNavigator } from '../../../../Composables/useScriptNavigator';
    import { useAudioPlayer } from '../../../../Composables/useAudioPlayer';
    import { useTypewriter } from '../../../../Composables/useTypeWriter';
    import useStageForm from '../../../../Composables/useStageForm';
    import LoadingContainer from '../../../container/LoadingContainer.vue';
    import PauseContainer from '../../../container/PauseContainer.vue';
    import AssessmentChoiceContainer from '../../../container/AssessmentChoiceContainer.vue';
    import DialogueContainer from '../../../container/DialogueContainer.vue';
    import LevelCompleteContainer from '../../../container/LevelCompleteContainer.vue';
    import StarReward from '../../../container/StarReward.vue';
    import { useI18n } from 'vue-i18n';
    import { router } from '@inertiajs/vue3';
    import { route } from 'ziggy-js';
    import Swal from 'sweetalert2';



    const props = defineProps({
        profile_pic: String,
        username: String,
        totalStar: Number,
        stageStatus: String
    });



    
    const numberOperations_bg = '/images/common/backgrounds/number-operations-bg.png';
    const npc_ana = '/images/common/npc/ana-explaining.png';
    const npc_ana_speaking = '/images/common/npc/ana-gif.gif';
    const skipBtn = '/images/common/buttons/nextStageBtn.png';
    const prevBtn = '/images/common/buttons/prevBtn.png';
    const container = '/images/common/container/demo-container.png';
    const additionSentence_container = '/images/grade1/lessons/numberOperations/addition/addition_sentence_container.png';

    const question_container = '/images/common/container/question-container2.png';
    const totalQuestion_container = '/images/common/container/totalQuestion-container.png';
    const dialogue_bubble = '/images/grade1/lessons/geometryMeasurement/2dShapes/right-answer-bubble.png';


    const star_reward = [
        '/images/common/rewards/star0.png',
        '/images/common/rewards/star1.png',
        '/images/common/rewards/star2.png',
        '/images/common/rewards/star3.png',
        '/images/common/rewards/star4.png',
        '/images/common/rewards/star5.png',
    ];



    const emit = defineEmits(['clickReplay', 'backToInteractivity']);

    const { t,tm,te } = useI18n();
    const SCRIPT_KEY = 'grade1.numberOperation.stage1.assessment';
    const script = tm(SCRIPT_KEY);

    console.log("Assessment Script: ", script);


    const {locale } = useI18n({useScope: 'global'});
    const { load, playAudio, stopAudio,pauseAudio,setVolume, isPlaying } = useAudioPlayer();
    const { text, isTyping, isPaused, speed, play, pause, resume, skip, setSpeed } = useTypewriter(60); // typing effect

    const saveLanguage = locale.value;

    const highlightNpc = ref(false);
    const isStartAssessment = ref(false);


    const {getAssessmentData} = useStageForm();
    const question_data = ref([]);
    const currentChoices = ref([]);   // current question's choices
    const currentQuestion = ref(null);
    const isCompleted = ref(false);
    const questionIndex = ref(0);
    const question_image = ref('');



    function loadQuestion(index){
        if(question_data.value.length > index){
            currentQuestion.value = question_data.value[index];

            console.log("Current Question: ", currentQuestion.value.question_image);
            question_image.value = currentQuestion.value.question_image;

            currentChoices.value = currentQuestion.value.choices;
        }else{
            currentChoices.value = [];
        }
    }


    const isLoading = ref(false);
    const lesson_id = 4;


    const startQuiz = async () =>{
        try{
            console.log("Question Data: ", question_data.value);
            const data = await getAssessmentData(lesson_id);

            if(data){
                question_data.value = data.questions;
                isCompleted.value = data.is_completed;

                loadQuestion(0);
                console.log("Current Choices: ", currentChoices.value);
                console.log("Questions: ", question_data.value);
                console.log("Is completed: ", isCompleted.value);
            }else{
                console.log("Error getting the question data!");
            }
        }catch(err){
            console.error("Error:", err);
        }finally{
            setTimeout(()=>{
                isLoading.value = false;
            }, 2500);            
        }
    }


    const score = ref(0);
    const animateStar = ref(false);
    watch(score, async () => {
        // reset then re-enable to restart CSS animation
        animateStar.value = false;
        await nextTick();           // wait for DOM/class update
        animateStar.value = true;
        setTimeout(() => {          // stop after the animation window
            animateStar.value = false;
        }, 800);
    });

    const attempt = ref(0);
    const isStageComplete = ref(false);
    const wrongAnswerId = ref(null);

    function nextQuestion(is_correct, answerId) { 

        if(is_correct === null || is_correct === undefined){
            return;
        }

        const feedback = ref('');

        if(is_correct === 1){
            score.value++;
            attempt.value = 0;
            feedback.value = script.question.feedback.correctAudio;
            if (questionIndex.value < question_data.value.length - 1) {
                questionIndex.value++;
                console.log("Question Index: ", questionIndex.value, "/", question_data.value.length - 1);
                loadQuestion(questionIndex.value);
            } else { 
                console.log("All questions completed!");
                isStageComplete.value = true;
                attempt.value = 0;
                questionIndex.value = 0;
            }
        }else{

            wrongAnswerId.value = answerId;

            setTimeout(() => {
                wrongAnswerId.value = null; 
            }, 2000);

            feedback.value = script.question.feedback.wrongAudio;
            attempt.value++;
            console.log("attempt: ", attempt.value);
        }

        if(feedback.value && !isStageComplete.value){
            console.log("Load Feedback!");
            
            load?.(feedback.value);
            playAudio?.();
            
        }else{
            stopAudio?.();
        }
    }


    const onNext = () => {
        if (isTyping.value) {    //check if still typing
            skip();     // fast-forward the typing
            stopAudio?.();
            return;
        }else{
            isLoading.value = true;
            highlightNpc.value = false;
            isStartAssessment.value = true;
            startQuiz();
        }
    }


    const isReadyToBack = ref(false);
    onMounted(()=>{
        window.bgm.volume = 0.1;
        if(props.stageStatus === 'completed' || props.stageStatus === 'interactivity_done'){
            isReadyToBack.value = true;
        }


        highlightNpc.value = true;
        const lineIntro = script.intro.text;
        const lineAudio = script.intro.audio; 

        play(lineIntro);
        
        if(lineAudio){
            load?.(lineAudio);
            playAudio?.();
        }else{
            stopAudio?.();
        }

        console.log("Script intro", script.intro.text);
    });

    const isPauseStage = ref(false);
    const handlePauseDisplay = (action) => {
        if(action === 'pause'){
            isPauseStage.value = true;
            pause();
            pauseAudio();
            
        }else if(action === 'resume'){
            window.bgm.volume = 0.1;
            isPauseStage.value = false;

            if(highlightNpc.value){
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


    const isClaimStar = ref(false);
    const star_earned = ref(0);
    const status = ref("interactivity_done");
    const {saveLessonProgress} = useStageForm();

    const handleStageProgress = async (nextAction) => {
        if (props.stageStatus !== 'completed') {
            isClaimStar.value = true;
            status.value = "completed";
            star_earned.value = 5;

            try {
                await saveLessonProgress(lesson_id, star_earned.value, status.value);
            } catch (error) {
                console.error("Error saving lesson progress:", error);
            }
        }

        isPauseStage.value = false;
        loadingStatus.value = null;
        
        // Set timeout for transition actions
        setTimeout(() => {
            isClaimStar.value = false;  
            isLoading.value = true;     

            
            setTimeout(() => {
                isLoading.value = false;
                nextAction();
            }, 2500);

        }, 3000);
    }

    const loadingStatus = ref(null);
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

        loadingStatus.value = "Exiting";
        isLoading.value = true;
        
        if(props.stageStatus !== 'completed'){

            console.log("Saving Student Progress...");

            try{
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


    const goToNextStage = () => {
        handleStageProgress(() => {
            router.visit(route('student.index', { category: 'numberOperation' }));
        });
    }


    const goHome = () => {
        handleStageProgress(() => {
            router.visit(route('student.index'));
        });
    }

    const goReplay = () => {
        handleStageProgress(() => {
            emit('clickReplay');
        });
    }


    const backToInteractivity = () =>{
        console.log("emitting back to interactivity")
        emit('backToInteractivity');
    }	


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

</script>

<style scoped>
    @keyframes zoomInOut {
        0%   { transform: scale(1); }
        30%  { transform: scale(1.15); } /* smaller zoom */
        60%  { transform: scale(0.95); } /* slight shrink */
        100% { transform: scale(1); }
    }

    .star-zoom {
        animation: zoomInOut 0.8s ease-in-out;
    }
</style>