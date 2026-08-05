<template>
    <div 
        class="fixed inset-0 bg-[rgba(0,0,0,0.5)] z-50 flex flex-col gap-y-3 overflow-y-auto items-center pt-20 pb-5 justify-center lg:py-10" 
    >

        <div class="w-full flex justify-between items-center sm:max-w-md md:max-w-2xl lg:max-w-5xl" v-if="questionData && currentQuestion">

            <div class="flex gap-x-5">
                <div class="p-2 px-3 border bg-white rounded-md">
                    <span class="font-semibold">{{previewIndex + 1}} / {{  questionData.quiz_questions.length}}</span>
                </div>

                <div class="p-2 px-3 border bg-white rounded-md">
                    <span 
                        class="font-semibold" 
                        v-if="currentQuestion.type === 'multiple_choice'"
                    >
                        Multiple Choice
                    </span>

                    <span 
                        class="font-semibold" 
                        v-else
                    >
                    Fill in the blanks
                    </span>
                </div>
            </div>


            <div>
                <button 
                    class="p-1 px-3 border bg-white rounded-md text-2xl font-bold hover:bg-gray-200 cursor-pointer"
                    @click="() => emit('closeQuestionPreview')"
                >
                    &times;
                </button>
            </div>
            
        </div>

        <div 
            class="w-full sm:max-w-md md:max-w-2xl lg:max-w-5xl relative p-3 flex flex-col gap-y-2" 
            style="background-color: #1A3A25;" 
            v-if="questionData && currentQuestion"
        >

            <div>
                <div class="flex gap-x-5 items-center" v-if="currentQuestion.question_text && currentQuestion.question_image">

                    <div class="w-[30%] h-64 relative overflow-hidden py-2 rounded-lg border-2" style="border-color: #129E00; background-color: #122815;" >
                        <div class="w-full h-full absolute inset-0 flex justify-center items-center">
                            <img :src="`/storage/${currentQuestion.question_image}`" alt="question_image" class="object-contain w-full h-full">
                        </div>
                    </div>  

                    <div class="w-full h-64 flex flex-col justify-center items-center relative" style="border-color: #129E00; background-color: #122815;">

                        <div class="w-full h-full flex justify-center items-center">

                            <span class="text-white text-xl font-bold text-center">
                                {{ currentQuestion.question_text  }}
                            </span>
                        </div>
                    </div>

                </div>

                <div class="w-full h-64 flex flex-col justify-center items-center relative" style="border-color: #129E00; background-color: #122815;" v-else>

                    <div class="w-full h-full flex justify-center items-center">

                        <span class="text-white text-2xl font-bold text-center">
                            {{ currentQuestion.question_text }}
                        </span>
                    </div>
                </div>
            </div>



            <div v-if="currentQuestion.type === 'multiple_choice'" class="pt-3">
                <div class="flex flex-wrap gap-3 justify-center items-center overflow-hidden p-3">

                    <div
                        v-for="(choice, index) in currentQuestion.quiz_choices"
                        :key="index"
                        class="relative w-full sm:flex-1 h-40 sm:h-56 rounded-lg flex items-center justify-center transition duration-200"
                        :class="[
                            // Background color depending on index
                            index === 0 ? 'bg-blue-800' :
                            index === 1 ? 'bg-orange-400' :
                            index === 2 ? 'bg-green-600' :
                            index === 3 ? 'bg-purple-600' : 'bg-gray-500',
                            choice.is_correct && isShowCorrectAnswer ? 'ring-4 ring-green-400' : ''
                        ]"
                    >


                        <div class="flex flex-col gap-y-2">

                            <div v-if="choice.choice_image" class="flex justify-center rounded-md shadow-md bg-white  relative">
                                <div>
                                    <img :src="`/storage/${choice.choice_image}`" alt="" class="object-contain w-25 h-25">
                                </div>
                                
                            </div>

                            <!-- Choice Text Input -->
                            <div class="w-full h-full flex justify-center items-center">
                                <span class="text-white text-xl lg:text-3xl font-bold text-center">
                                    {{ choice.choice_text }}
                                </span>
                            </div>
                        </div>
                    </div>

                </div>
            </div>


            <div
                v-if="currentQuestion.type === 'fill_blank'"
                class="w-full h-65 flex flex-col justify-center items-center"
            >
                <div class="w-[60%]">
                    <input
                    type="text"
                    disabled
                    placeholder="Enter correct answer here..."
                    class="
                        px-4 py-2 font-bold text-white outline-none
                        rounded-lg border-b-[4px] border-b-white shadow-md
                        w-full text-center lg:text-2xl lg:h-[70px] 
                    "
                    style="background-color: #314D3A;"
                    />
                </div>

                <div class="w-[60%] h-10 flex items-start justify-start mt-2">
                    <span
                        v-if="isShowCorrectAnswer"
                        class="font-bold text-white text-2xl"
                    >
                    <span class="text-green-600">✓ Correct Answer: </span>
                    {{ currentQuestion.quiz_choices[0]?.choice_text || 'No answer available' }}
                    </span>
                </div>
            </div>



        </div>

        <div class="w-full flex justify-between sm:max-w-md md:max-w-2xl lg:max-w-5xl">

            <div>
                <button 
                    class="p-2 px-3 border bg-white rounded-md flex gap-x-2 items-center"
                    @click="toggleShowCorrectAnswer"
                >
                    <img 
                    :src="isShowCorrectAnswer ? hideBtn : viewBtn" 
                    alt="" 
                    class="object-contain w-5 h-5 invert"
                    >
                    {{ isShowCorrectAnswer ? 'Hide Answer' : 'Show Answer' }}
                </button>
            </div>


            <div class="flex gap-x-5 items-center">

                <div class="flex flex-col gap-y-2">
                    <button 
                        class="p-2 px-5 border bg-white rounded-md"
                        @click="changeQuestionPreview('prev')"
                    >
                        <
                    </button>

                </div>

                <div class="flex flex-col gap-y-2 items-center">
                    <button 
                        class="p-2 px-5 border bg-white rounded-md"
                        @click="changeQuestionPreview('next')"
                    >
                        >
                    </button>

                </div>
                
            </div>
        </div>

    </div>
</template>

<script setup>
    import { onMounted, defineProps, ref, watch } from 'vue';



    const props = defineProps({
        questions: [Array,Object],
        questionIndex: Number
    });

    const emit = defineEmits(['closeQuestionPreview']);





    const viewBtn = '/icons/viewBtn.png';
    const hideBtn = '/icons/hideBtn.png';

    const questionData = ref(null);

    const previewIndex = ref(0);
    const currentQuestion = ref(null);
    const changeQuestionPreview = (action) => {

        if(!questionData.value){
            return;
        }

        const totalQuestions = questionData.value.quiz_questions.length;


        console.log("Total questions: ", totalQuestions);


        if (action === 'next' && previewIndex.value < totalQuestions - 1) {
            previewIndex.value++;
        } else if (action === 'prev' && previewIndex.value > 0) {
            previewIndex.value--;
        }

        currentQuestion.value = questionData.value.quiz_questions[previewIndex.value].question_bank;

    }

    const isShowCorrectAnswer = ref(false);
    const toggleShowCorrectAnswer = () => {
       isShowCorrectAnswer.value = !isShowCorrectAnswer.value;
    }





    watch(previewIndex, (newIndex) => {
        if (questionData.value && questionData.value.quiz_questions[newIndex]) {
            currentQuestion.value = questionData.value.quiz_questions[newIndex].question_bank;
            console.log("Current Question:", currentQuestion.value);
        }
    });




    
    onMounted(()=>{
        if(props.questions){
            console.log('Questions: ', props.questions);

            questionData.value = props.questions;

            if(props.questionIndex){
                previewIndex.value = props.questionIndex;
            }

            currentQuestion.value = questionData.value.quiz_questions[previewIndex.value].question_bank; //question data
            // currentQuestion.value = questionData.value[previewIndex.value].question_bank; 
            console.log("Current Question: ", currentQuestion.value);
        }else{
            console.log("No questions defined");
        }
    });




</script>