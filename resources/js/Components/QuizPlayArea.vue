<template>

    

    <div class="fixed inset-0 bg-[rgba(0,0,0,0.5)] z-50 w-full h-full flex overflow-y-auto items-center justify-center" v-if="isCorrectAnswer && isShowFeedback">
            
        <div class="flex gap-x-3 items-center animate-pop-bounce">
            <span class="text-white text-3xl lg:text-5xl font-bold">+{{ pointsToAdd }}</span>
            <img :src="star" alt="Star" class="object-contain w-[80px] h-auto">
        </div>

    </div>

    <div 
        class="w-full max-w-lg lg:max-w-5xl relative flex flex-col gap-y-2" 
        v-if="props.quiz && currentQuestion"
    >

       

        <div class="w-full flex justify-center"> 
            <div class="w-[80%] flex justify-start bg-[#D9D9D9] border h-3 sm:h-4 rounded-md" style="border-color: #129E00;"> 
                <div 
                    class="bg-[#129E00] h-full rounded-md transition-all duration-300" 
                    :style="{ width: (timeLeft / currentQuestion.time_limit_seconds) * 100 + '%' }" 
                ></div> 
            </div> 
        </div>

       

        <div>
            <div 
                :class="[
                    'w-full h-30 lg:h-64 flex flex-col gap-y-2 justify-center items-center border relative',
                    currentQuestion.type === 'multiple-choice' ? 'bg-[#122815]' : 'bg-gray-300/20'
                ]"
                style="border-color: #129E00;"
            >

                <div class="absolute left-0 lg:flex lg:justify-center top-0 z-50">
                    <div class="rounded-full bg-[#223E2C] border px-3 py-1" style="border-color: #129E00;">
                        <span class="text-xl font-bold text-white">{{ answeredCount+1 }}/{{ totalQuestions }}</span>
                    </div>
                </div>

                <div class="" v-if="currentQuestion.question_bank.question_image">
                    <img :src="`/storage/${currentQuestion.question_bank.question_image}`" alt="" class="object-contain w-10 h-10 lg:w-[120px] lg:h-auto">
                </div>


                <div class="w-full flex justify-center items-center">
                    <span class="text-white text-xl lg:text-3xl font-bold text-center">
                        {{ currentQuestion.question_bank.question_text }}
                    </span>
                </div>

                

            </div>
        </div>



        <div v-if="currentQuestion.question_bank.type === 'multiple_choice'" class="w-full">
            <div class="w-full flex flex-wrap gap-y-3 gap-x-2 lg:gap-x-3 justify-center items-center overflow-hidden lg:py-3">

                <div
                    v-for="(choice, index) in currentQuestion.question_bank.quiz_choices"
                    :key="index"
                    @click="!isShowFeedback && handleAnswer(currentQuestion.question_bank_id, choice.id)"
                    class="relative w-full sm:flex-1 h-20 lg:h-45 rounded-lg flex items-center justify-center cursor-pointer transition-transform duration-200 hover:scale-110"
                    :class="getChoiceClass(choice.id)"
                >
                    <div class="flex flex-col gap-y-2">

                        <div v-if="choice.choice_image" class="flex justify-center rounded-md shadow-md bg-white  relative">
                            <div>
                                <img :src="`/storage/${choice.choice_image}`" alt="" class="object-contain w-8 h-8 lg:w-25 lg:h-25">
                            </div>
                            
                        </div>

                        <!-- Choice Text Input -->
                        <div class="w-full h-full flex justify-center items-center">
                            <span class="text-3xl lg:text-5xl font-bold text-center">
                                {{ choice.choice_text }}
                            </span>
                        </div>
                    </div>
                </div>
            </div>
        </div>


        <div
            v-if="currentQuestion.question_bank.type === 'fill_blank'"
            class="w-full h-25 lg:h-65 flex flex-col justify-center items-center bg-[#122815] relative"
        >
            <div class="w-[60%]">
                <input
                    type="text"
                    v-model="answerText"
                    placeholder="Type your answer here..."
                    class="
                        px-4 py-2 font-bold text-white outline-none
                        rounded-lg border-b-[4px] border-b-white shadow-md
                        w-full text-center lg:text-2xl lg:h-[70px] bg-[#314D3A]
                    "
                />
            </div>

            <div class="w-[60%] h-10 flex items-start justify-start mt-2">
                <span
                    v-if="isShowFeedback && !isCorrectAnswer"
                    class="font-bold text-white text-2xl"
                >
                <span class="text-green-600">Correct Answer: </span>
                    {{ currentQuestion.question_bank.quiz_choices[0]?.choice_text || 'No answer available' }}
                </span>
            </div>

            <div class="absolute bottom-0 right-5">
                <button 
                    class="cursor-pointer"
                    @click="handleAnswer(currentQuestion.question_bank_id,null)"
                >
                    <img :src="submitBtn" alt="" class="object-contain w-[80px] lg:w-[150px] h-auto">
                </button>
            </div>
        </div>

    </div>

    <div v-if="isQuizEnd && finalScore">
        <QuizCompleteContainer 
            :total-star="finalScore" 
            :total-question="totalQuestions" 
            :correct-answer="correctCount"
            @replay-quiz="()=> emit('replayQuiz')"
        />
    </div>



</template>

<script setup>
    import axios from 'axios';
    import Swal from 'sweetalert2';
    import { onMounted, ref,defineProps,computed, onBeforeUnmount, defineEmits, watch } from 'vue';
    import { route } from 'ziggy-js';
    import { router } from '@inertiajs/vue3';
    import QuizCompleteContainer from './container/QuizCompleteContainer.vue';


    const props = defineProps({
        session: Object,
        quiz: Object,
        record: Object
    });


    const emit = defineEmits(['replayQuiz']);


    const correctAudio = '/audio/common/correct.mp3';
    const wrongAudio = '/audio/common/wrong.mp3';


    const submitBtn = '/images/common/buttons/submitBtn.png';
    const star = '/images/common/rewards/star.png';

    // Stores selected answers keyed by question id
    const selectedAnswers = ref({});
    const answerText = ref('');

   

    //state or local variable 
    const questions = ref([]);
    const currentIndex = ref(0);
    const currentScore = ref(0);
    const currentTimeLimit = ref(null);


    //time controller state variable
    const timeLeft = ref(0);
    let timerInterval = null;



    const handleTimeUp = () => {
        handleAnswer(currentQuestion.value.question_bank_id,null);
    }



    const setNextQuestionTimer = () => {
        clearInterval(timerInterval);

        timeLeft.value = currentQuestion.value.time_limit_seconds || 0;

        if (timeLeft.value > 0) {
            timerInterval = setInterval(() => {
                timeLeft.value--
                if (timeLeft.value <= 0) {
                    clearInterval(timerInterval)
                    handleTimeUp();
                }
            }, 1000);
        }
    }




    const quizRecordId = ref(null); //variable to store the prop.record.id to store in saving answer

    const isCorrectAnswer = ref(false);
    const isShowFeedback = ref(false);
    const pointsToAdd = ref(0);
    const correctChoiceId = ref(null);
    const correctCount = ref(0);



    //flag for preventing double submission
    const isSubmitting = ref(false);

    async function storeAnswer(questionId, choiceId){
         if (isSubmitting.value){
            return;
        } 

        isSubmitting.value = true;

        try {
            
            if(quizRecordId.value){
                const response = await axios.post(route('quiz_session.quiz_answer.storeQuizAnswer'), {
                    quiz_record_id: quizRecordId.value,
                    question_bank_id: questionId,
                    selected_choice_id: choiceId,
                    answer_text: answerText.value || null
                });

                
                const { is_correct, points,correct_choice_id  } = response.data;

                correctChoiceId.value = correct_choice_id;
                isShowFeedback.value = true;

                // if (is_correct !== null) {
                //     answeredCount.value++;
                // }

                if(is_correct){
                    currentScore.value += points;
                    pointsToAdd.value = points;
                    
                    isCorrectAnswer.value = true;
                    correctCount.value++;

                    if(!isQuizEnd.value){
                        playSound(correctAudio);
                    }

                    console.log("correct!");

                }else{
                    isCorrectAnswer.value = false;
                    if(!isQuizEnd.value){
                        playSound(wrongAudio);
                    }
                    console.log("incorrect!");
                }

               
                
            }

        } catch (err) {
            const message =
                err.response?.data?.error ||
                err.response?.data?.message ||
                'Failed to submit answer.';

            // Step 4: Show SweetAlert error popup
            Swal.fire({
                title: 'Something wrong in submitting quiz answer',
                text: message,
                icon: 'error',
                confirmButtonText: 'OK'
            });


        }finally{
            isSubmitting.value = false;
            
        }

    }


    const isQuizEnd = ref(false);
    const selectedChoiceId = ref(null);
    

    const handleAnswer = async (questionId, choiceId) => {
        selectedChoiceId.value = choiceId;
        selectedAnswers.value[questionId] = choiceId;

        clearInterval(timerInterval);

        await storeAnswer(questionId,choiceId);


        //find the first unanswered index
        let nextUnansweredIndex = -1;
        for (let i = 0; i < questions.value.length; i++) {
            const question = questions.value[i];
            const hasAnswer = selectedAnswers.value[question.question_bank_id];

            // Start checking only after the current question
            if (i > currentIndex.value && !hasAnswer) {
                nextUnansweredIndex = i;
                break;
            }        
        }

        
        if (nextUnansweredIndex !== -1 && answeredCount.value <= totalQuestions.value) { 
            setTimeout(() => {
                isShowFeedback.value = false;
                isCorrectAnswer.value = false;
                answerText.value = '';
                selectedChoiceId.value = null;
                answeredCount.value++;
                currentIndex.value = nextUnansweredIndex;

                setNextQuestionTimer(); //Start timer for the next question

            }, 2000);
        }else { 
            clearInterval(timerInterval.value);
            console.log("End of the quiz"); 
            await finishQuiz(); 
            isQuizEnd.value = true;
           
            // // All questions are answered 
        }

        //set the current index or current question to unanswered question
    }

    const finalScore = ref(0);

    const finishQuiz = async () => {

        if(!sessionId.value){
            console.log("No session id");
            return;
        }

        try {
            const response = await axios.put(route('quiz_session.finishQuiz'),{
                quiz_record_id: quizRecordId.value,
                quiz_session_id: sessionId.value
            });

            if(response.data){
                finalScore.value = response.data.score;
            }

        } catch (error) {   
            console.log("error finishing the quiz: ", error);
        }

    }




    const getChoiceClass = (choiceId) => {

        console.log("selected Choice ID parameter: ", choiceId);
        console.log("selected choice id: ", selectedChoiceId.value);
        console.log("Correct Choice id: ", correctChoiceId.value);

        if (!isShowFeedback.value) return 'bg-white hover:bg-gray-100'; // default

        // Highlight correct choice always green
        if (choiceId === correctChoiceId.value) {
            return 'bg-green-500 text-white border-4 border-green-700';
        }

        // If user selected this choice but it’s wrong, show red
        if (choiceId === selectedChoiceId.value && !isCorrectAnswer.value) {
            return 'bg-red-500 text-white border-4 border-red-700';
        }

        // Others stay neutral
        return 'bg-white text-gray-800';
    };







    function playSound(path) {
        const audio = new Audio(path);
        audio.play();
    }

    const currentQuestion = computed(() => questions.value[currentIndex.value]);
    const totalQuestions = computed(() => questions.value.length);

    const answeredCount = ref(0);
    const sessionId = ref(null);


    const initializeQuiz = () => {

        clearInterval(timerInterval);

        //reset reactive states
        questions.value = [];
        selectedAnswers.value = {};
        correctCount.value = 0;
        answeredCount.value = 0;
        currentIndex.value = 0;
        timeLeft.value = 0;


        console.log("Session data: ", props.session);
        console.log("Quiz Data: ", props.quiz);
        console.log("Record data: ", props.record);

        if(props.session){
            sessionId.value = props.session.id;
            console.log("sessionId: ", sessionId.value);
        }

        
        if(props.quiz && props.record){

            // Step 1: Load all quiz questions
            questions.value = props.quiz.quiz_questions;
            quizRecordId.value = props.record.id;


            //Step 2: Reorder questions using saved question_order
            if (props.record.question_order && Array.isArray(props.record.question_order)) {
                questions.value = questions.value.sort((a, b) => {
                    return (
                        props.record.question_order.indexOf(a.question_bank_id) -
                        props.record.question_order.indexOf(b.question_bank_id)
                    );
                });
            }


            //Step 3: get all the previous answers if meron
            const previousAnswers = props.record.quiz_answers || [];


            console.log("previous Answers: ", previousAnswers);


            previousAnswers.forEach((answer) => {
                const questionId = answer.question_bank_id;

                // If multiple-choice, store choice ID
                if (answer.selected_choice_id !== null && answer.selected_choice_id !== undefined) {
                    selectedAnswers.value[questionId] = answer.selected_choice_id;
                }
                // If fill-in-the-blank, store the text
                else if (answer.answer_text && answer.answer_text.trim() !== '') {
                    selectedAnswers.value[questionId] = answer.answer_text.trim();
                }

                // Count correct answers
                if (answer.is_correct) {
                    correctCount.value++;
                }

            });


            // step 4: Calculate already answered count
            answeredCount.value = Object.keys(selectedAnswers.value).length;


            //Step 5: Find the first unanswered question
            let firstUnansweredIndex = -1;

            for (let i = 0; i < questions.value.length; i++) {
                const question = questions.value[i]
                const hasAnswer = selectedAnswers.value[question.question_bank_id]

                if (!hasAnswer) {
                    firstUnansweredIndex = i
                    break;
                }
            }   


            //Step 6: set the current index to the first unanswered index so the user will start from there
            if (firstUnansweredIndex !== -1) {
                currentIndex.value = firstUnansweredIndex
                console.log(`Resuming at question index: ${firstUnansweredIndex}`);
            } else {

                // If all are answered, start from the first question
                currentIndex.value = 0;
                console.log("All questions are already answered.");
            }

            setNextQuestionTimer();

            // Debugging output
            console.log("Ordered Questions:", questions.value.map(q => q.question_bank_id));
            console.log("Selected Answers:", selectedAnswers.value);
            console.log("Current Index:", currentIndex.value);

        }
    }


    onMounted(()=>{
        window.bgm.volume = 0.1;
        initializeQuiz();
    });

    watch(
        () => [props.session, props.quiz, props.record],
        ([newSession, newQuiz, newRecord]) => {
            if (newSession && newQuiz && newRecord) {
                console.log("Props updated — starting new attempt");
                initializeQuiz(); // 👈 reinitialize quiz when parent sends new data
            }
        },
        { deep: true }
    );


    onBeforeUnmount(() => clearInterval(timerInterval));



</script>

<style scoped>

@keyframes pop-bounce {
  0% {
    transform: scale(0.5);
    opacity: 0;
  }
  60% {
    transform: scale(1.3);
    opacity: 1;
  }
  80% {
    transform: scale(0.9);
  }
  100% {
    transform: scale(1);
  }
}

.animate-pop-bounce {
  animation: pop-bounce 0.7s cubic-bezier(0.25, 1, 0.5, 1) forwards;
}


</style>