<template>
    
    <StageLayout 
        :background="geometryMeasurement_bg" 
        :avatar="props.profile_pic" :username="props.username" 
        :totalStar="props.totalStar"
        @clickMenu="handlePauseDisplay('pause')"
    >

        <div class="absolute left-5 top-20 z-50" v-if="isReadyToBack && !isLoading">
            <button @click="backToInteractivity" class="cursor-pointer">
                <img :src="prevBtn" alt="" class="object-contain w-10 lg:w-20 h-auto">
            </button>
        </div>

        <div class="absolute top-5 w-full h-full flex justify-center items-center z-99" v-if="isLoading">
            <LoadingContainer :status="loadingStatus"/>
        </div>

        <div class="h-full w-full flex flex-col mt-5 md:mt-5 lg:mt-10" v-else>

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
                        <img :src="question_container" alt="Question Container" class="object-contain w-95 md:w-85 lg:w-180 h-auto">

                        <div class="absolute inset-0 w-full flex flex-col gap-y-5 md:gap-y-3 justify-center items-center">

                            <h1 
                                class="text-white font-bold px-3 text-center lg:text-2xl" 
                                v-if="saveLanguage === 'en-US'"
                                
                            >
                                <span :style="{ WebkitTextStroke: '1px black' }" class="font-extrabold">Question:</span> {{ currentQuestion.question_text_en }}
                            </h1>
                            <h1 class="text-white font-bold text-center px-3 lg:text-2xl" v-else>Tanong: {{ currentQuestion.question_text_fil }}</h1>

                            <img :src="question_image" alt="Question Image" class="object-contain w-20 lg:w-45 h-auto pb-5 md:pb-10" v-if="question_image"/>
                        </div>

                    </div>

                   


                    
                </div>


                


                <!-- NPC positions -->
                <div class="flex justify-end mr-3 lg:mr-5" v-if="!highlightNpc">
                    <div class="flex flex-col items-center" v-if="question_data">
                        <div>
                            <img 
                                :src="star_reward[score]" 
                                :key="score"  
                                alt="Star reward" class="object-contain w-30 lg:w-50 h-auto"
                                :class="{'star-zoom': animateStar}"
                            >
                        </div>
                    
                        <img :src="dialogue_bubble" alt="Dialogue bubble" class="object-contain w-25 md:w-20 lg:w-58 h-auto">
                        <img :src="npc_joseph" alt="Playground" class="object-contain w-20 lg:w-40 h-auto" />
                    </div>

                    <div v-else>
                        <img :src="npc_joseph_speaking" alt="Playground" class="object-contain w-40 md:w-35 lg:w-85 h-auto" v-if="isSpeaking"/>
                        <img :src="npc_joseph" alt="Playground" class="object-contain w-40 md:w-35 lg:w-85 h-auto" v-else/>
                    </div>
                </div>

                <div class="w-full flex justify-center" v-else>
                    <img :src="npc_joseph_speaking" alt="Playground" class="object-contain w-40 md:w-35 lg:w-85 h-auto" v-if="isSpeaking"/>
                    <img :src="npc_joseph" alt="Playground" class="object-contain w-40 md:w-35 lg:w-85 h-auto" v-else/>
                </div>
            </div>

            <!-- Chat bar: sticks to bottom of viewport when scrolling -->
            <div class="shrink-0">
                <AssessmentChoiceContainer 
                    :choices="currentChoices" 
                    @click-submit="nextQuestion" 
                    :attempt="attempt" 
                    :wrong-answer-id="wrongAnswerId"
                    :showChoiceImg="false"
                    :showChoiceText="true"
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
    import { onMounted, ref, watch,computed, defineProps,defineEmits, nextTick } from 'vue';
    import StageLayout from '../../../../Layouts/StageLayout.vue';
    import DialogueContainer from '../../../container/DialogueContainer.vue';
    import { useTypewriter } from '../../../../Composables/useTypeWriter';
    import { useI18n } from "vue-i18n";
    import { useScriptNavigator } from '../../../../Composables/useScriptNavigator';
    import useStageForm from '../../../../Composables/useStageForm';
    import AssessmentChoiceContainer from '../../../container/AssessmentChoiceContainer.vue';
    import { useAudioPlayer } from '../../../../Composables/useAudioPlayer';
    import PauseContainer from '../../../container/PauseContainer.vue';
    import LevelCompleteContainer from '../../../container/LevelCompleteContainer.vue';
    import StarReward from '../../../container/StarReward.vue';
    import LoadingContainer from '../../../container/LoadingContainer.vue';
    import { router } from '@inertiajs/vue3';
    import { route } from 'ziggy-js';
    import Swal from 'sweetalert2';

    const geometryMeasurement_bg = '/images/common/backgrounds/geometry-measurement-bg.png';
    const defaultAvatar = '/images/common/default-profile.jpg';
    const npc_joseph = '/images/common/npc/joseph-explaining.png';
    const dialogue_bubble = '/images/grade1/lessons/geometryMeasurement/2dShapes/right-answer-bubble.png';
    const question_container = '/images/common/container/question-container.png';
    const totalQuestion_container = '/images/common/container/totalQuestion-container.png';
    const exitIcon = '/images/common/npc/exit-icon.png';
    const npc_joseph_speaking = '/images/common/npc/joseph-gif.gif';


    const star_reward = [
        '/images/common/rewards/star0.png',
        '/images/common/rewards/star1.png',
        '/images/common/rewards/star2.png',
        '/images/common/rewards/star3.png',
        '/images/common/rewards/star4.png',
        '/images/common/rewards/star5.png',
    ];
    

    const props = defineProps({
        profile_pic: String,
        username: String,
        totalStar: Number,
        stageStatus: String
    });

    const prevBtn = '/images/common/buttons/prevBtn.png';

    const emit = defineEmits(['clickReplay', 'backToInteractivity']);




    const { t,tm,te } = useI18n();
    const SCRIPT_KEY = 'grade1.geometryMeasurement.stage1.assessment';
    const script = tm(SCRIPT_KEY);

    console.log("Assessment Script: ", script);


    const {locale } = useI18n({useScope: 'global'});
    const { load, playAudio, stopAudio,pauseAudio, setVolume,isPlaying } = useAudioPlayer();
    const { text, isTyping, isPaused, speed, play, pause, resume, skip, setSpeed } = useTypewriter(35); // typing effect

    const saveLanguage = locale.value;

    const highlightNpc = ref(false);
    const isStartAssessment = ref(false);
    const isLoading = ref(false);

  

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

    const attempt = ref(0);
    const wrongAnswerId = ref(null);
    const isStageComplete = ref(false);
    
    // const isFeedback = ref(false);
    function nextQuestion(is_correct,answerId) { 

        if(is_correct === null || is_correct === undefined){
            return;
        }

        const feedback = ref('');

        if(is_correct === 1){
            score.value++;
            feedback.value = script.question.feedback.correctAudio;
            attempt.value = 0;
            if (questionIndex.value < question_data.value.length - 1) {
                questionIndex.value++;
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

    const lesson_id = 1;
    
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
            playAudio?.();
            resume();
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
            }catch (error) {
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


    // const isLoading = ref(false);
    const loadingStatus = ref(null);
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


        loadingStatus.value = 'Exiting';
        isLoading.value = true;
        isPauseStage.value = false;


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
            router.visit(route('student.index', { category: 'geometryMeasurement' }));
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