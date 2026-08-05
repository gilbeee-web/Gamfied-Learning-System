<template>
    <div 
        class="fixed inset-0 bg-[rgba(0,0,0,0.5)] z-50 flex gap-x-3 overflow-y-auto items-center justify-center" 
    >   

        <div class="w-full h-screen bg-white flex flex-col gap-y-2 items-start sm:max-w-md md:max-w-2xl lg:max-w-5xl relative">

            <div class="absolute right-2 top-0">
                <button 
                    class="text-4xl cursor-pointer"
                    @click="() => emit('closeReuseQuestionModal')"
                >
                    &times;
                </button>
            </div>

            <div class="w-full flex flex-col gap-y-5 shadow-md px-2 py-4">
                <div class="w-[90%] flex bg-white border border-gray-400 rounded-md overflow-hidden">

                    <input 
                        type="text" 
                        v-model="searchInput"
                        @keyup.enter="searchQuizzes"
                        class="flex-1 py-3 px-3 outline-none text-gray-700"
                        placeholder="Enter topic name..."
                    >
                    <button 
                        type="button"
                        @click="searchQuizzes"
                        class="rounded-md bg-green-500 text-white font-bold px-5 py-2 flex items-center gap-x-2 hover:bg-green-600 transition"
                    >
                        Search
                    </button>
                </div>

                <div class="flex gap-x-3 items-center">
                    <span>Filter By: </span>

                    <select 
                        class="border py-2 px-3 rounded-md bg-white" 
                        v-model="filter_grade_levelId"
                        @change="filterQuizzes(filter_grade_levelId,filter_totalQuestion)"
                    >
                        <option value="">Grade Level</option>
                        <option value="1">Grade 1</option>
                        <option value="2">Grade 2</option>
                        <option value="3">Grade 3</option>
                    </select>

                    <select 
                        class="border py-2 px-3 rounded-md bg-white" 
                        v-model="filter_totalQuestion"
                        @change="filterQuizzes(filter_grade_levelId,filter_totalQuestion)"
                    >
                        <option value="">Number of questions</option>
                        <option value="1-5">1–5 questions</option>
                        <option value="6-10">6–10 questions</option>
                        <option value="11-20">11–20 questions</option>
                        <option value="5">Exactly 5 questions</option>
                        <option value="10">Exactly 10 questions</option>
                    </select>
                </div>
            </div>


            <div class="w-full h-full grid grid-cols-1 md:grid-cols-[35%_64%] gap-3 p-3">

                <div class="flex flex-col h-full w-full rounded-md overflow-hidden gap-y-2">

                    <div class="p-3 bg-gray-100 border rounded shadow-md" style="border-color: #ADAFB6;">
                        <span class="font-semibold block mb-3">Show content from:</span>

                        <div class="flex gap-x-5 items-center">
                            <input 
                                type="radio" 
                                class="w-4 h-4 accent-gray-600 cursor-pointer"
                                name="content" 
                                value="public_library" 
                                v-model="quizLibrary"
                                @change="changeQuizLibrary('public_library')"
                            >

                            <span>Public Library</span>
                        </div>

                        <div class="flex gap-x-5 items-center">
                            <input 
                                type="radio" 
                                class="w-4 h-4 accent-gray-600 cursor-pointer"
                                name="content" 
                                value="my_library" 
                                v-model="quizLibrary"
                                @change="changeQuizLibrary('my_library')"
                            >

                            <span>My Library</span>
                        </div>
                    </div>

                    <div class="flex-1 max-h-[60vh] overflow-y-auto bg-gray-100 p-3 space-y-3 rounded shadow-md">

                        <div class="h-full flex justify-center items-center" v-if="isSearching && !isSelectedQuiz">
                            <video autoplay loop muted playsinline class="w-12 h-12">
                                <source :src="loading" type="video/webm" />
                            </video>
                            {{ console.log('Loader visible 1') }}
                        </div>

                        <div 
                            v-else-if="currentQuizzes && currentQuizzes.length > 0"
                            v-for="quiz in currentQuizzes" 
                            :key="quiz.id" 
                            @click="selectQuiz(quiz.id)"
                            class="flex items-center gap-x-3 border border-gray-300 rounded-md p-3 bg-white hover:bg-gray-100 transition cursor-pointer"
                            :class="{
                                'ring-2 ring-green-500 bg-blue-50': selectedQuizId === quiz.id  // highlight
                            }"
                        >
                            <div class="w-16 h-16 bg-gray-300 rounded">
                                <img 
                                    :src="quiz.quiz_image ? `/storage/${quiz.quiz_image}` : default_quizCover" 
                                    alt="quiz image" 
                                    class="object-contain w-16 h-16 rounded"
                                >
                            </div>
                            
                            <div class="flex flex-col text-sm">
                                <span class="font-bold">{{ quiz.title }}</span>
                                <span>Grade {{quiz.grade_level_id}}</span>
                                <span>{{ quiz.question_count }} Qs</span>
                            </div>
                        </div>

                        <div class="h-full flex justify-center items-center" v-else>
                            <span class="w-[70%] text-gray-500 font-extrabold text-[34px] text-center">No quizzes found</span>
                        </div>

                    </div>
                </div>



                <div class="flex flex-col h-full border border-gray-400 rounded-md bg-white p-3">




                    <div class="h-full flex justify-center items-center" v-if="!isSelectedQuiz">
                        <span class="w-[70%] text-gray-500 font-extrabold text-[34px] text-center">Choose a quiz to view its preview.</span>
                    </div>

                    
                    <div class="h-full flex justify-center items-center" v-else-if="isSearching && isSelectedQuiz">
                        <video autoplay loop muted playsinline class="w-12 h-12">
                            <source :src="loading" type="video/webm" />
                        </video>
                        {{ console.log('Loader visible2') }}
                    </div>
                   

                    <div v-else>

                        <div v-if="currentQuestions && currentQuestions.quiz_questions && currentQuestions?.quiz_questions?.length > 0">
                            <div class="flex justify-between items-center p-2 mb-5 border rounded-md">

                                <div>
                                    <h2 class="font-bold">{{ currentQuestions.title }}</h2>
                                    <span class="text-gray-500 text-sm font-semibold">{{ currentQuestions.question_count }} questions</span>
                                </div>

                                <button 
                                    class="bg-green-500 text-white font-semibold px-4 py-2 rounded hover:bg-green-600 transition"
                                    :disabled="isBulkAdding"
                                    @click="storeBulkReuseQuestion"
                                >
                                    <template v-if="isBulkAdding">
                                        <span class="flex items-center gap-x-2">
                                            <video autoplay loop muted playsinline class="w-5 h-5">
                                                <source :src="loading" type="video/webm" />
                                            </video>
                                            Adding...
                                        </span>
                                    </template>

                                    <template v-else>
                                        + Add all question
                                    </template>
                                </button>

                            </div>

                            <div class="flex-1 max-h-[60vh] overflow-y-auto space-y-3">
                                <div 
                                    v-for="question in currentQuestions.quiz_questions" 
                                    :key="question.id" 
                                    class="border border-gray-300 rounded-md p-4 shadow-sm"
                                >
                                    <div class="flex justify-between items-center mb-2">
                                        <img 
                                            v-if="question.question_bank?.question_image"
                                            :src="`/storage/${question.question_bank?.question_image}`" 
                                            alt="Question image"
                                            class="object-contain w-10 h-10"
                                        >
                                        <h3 v-else class="text-sm"></h3>
                                        <button 
                                            class="border rounded px-3 py-1 text-sm font-medium hover:bg-gray-100"
                                            @click="storeReuseQuestion(question.question_bank_id)"
                                            :disabled="isAdding[question.question_bank_id]"
                                        >
                                            {{ isAdding[question.question_bank_id] ? 'Adding...' : '+ Add question' }}
                                        </button>
                                    </div>

                                    <p class="font-medium">{{ question.question_bank?.question_text }}</p>
                                    <p class="text-gray-500 text-sm mb-2">Answer choices</p>

                                    <div class="grid grid-cols-2 gap-2 text-sm">
                                        <div 
                                            v-for="choice in question.question_bank.quiz_choices"
                                            :key="choice.id"
                                            class="flex gap-x-2 text-lg"
                                            :class="choice.is_correct ? 'text-green-600' : 'text-red-600'"
                                        >
                                            <span>{{ choice.is_correct ? '✓' : '✗' }}</span>
                                            <span>{{ choice.choice_text }}</span>
                                        </div>
                                    </div>

                                </div>
                            </div>


                        </div>

                        <div v-else>
                            <p class="text-gray-500 text-center font-semibold">No questions found.</p>
                        </div>

                        
                        
                        
                    </div>

                </div>                
            </div>
        </div>

    </div>
</template>

<script setup>
    import Swal from 'sweetalert2';
    import { ref,defineEmits,defineProps, onMounted, nextTick } from 'vue';

    const emit = defineEmits(['closeReuseQuestionModal', 'successQuestionAdded']);


    const props = defineProps({
        quizzes: [Object, Array],
        currentQuiz_id: Number
    });


    const loading = '/images/common/gif/loading2.webm';
    const default_quizCover = '/images/common/logo/quiz-cover.png';

    

    const isSelectedQuiz = ref(false);
    const currentQuizId = ref(null);


    const searchInput = ref('');

    const isSearching = ref(false);

    const quizLibrary = ref('public_library');

    const currentQuestions = ref(null);
    const currentQuizzes = ref(null);

    const searchQuizzes = async () => {

        console.log("click search");
        if (!searchInput.value.trim()){
            return;
        } 
        
        isSearching.value = true;
        

        try {

            const routeName = quizLibrary.value === 'public_library' ? 'quiz.searchPublicQuizzes' : 'quiz.searchMyQuizzes';

            const response = await axios.get(route(routeName), {
                params: { keyword: searchInput.value }
            });

            currentQuizzes.value = response.data
            console.log("searching...");

        } catch (error) {
            console.error('Search error:', error)
        } finally {
            setTimeout(()=>{
                isSearching.value = false
            }, 1000);
        }
    }


    const filter_grade_levelId = ref('');
    const filter_totalQuestion = ref('');

    const filterQuizzes = async (grade_level_id, total_question) => {
        
        isSearching.value = true;
        

        try {
            const response = await axios.get(route('quiz.filterQuizzes'), {
                params: { 
                    category: quizLibrary.value,
                    grade_level_id: grade_level_id,
                    total_question: total_question
                }
            });

            currentQuizzes.value = response.data
            console.log("searching...");

        } catch (error) {
            console.error('Search error:', error)
        } finally {
            setTimeout(()=>{
                isSearching.value = false
            }, 1000);
        }
    }


    const changeQuizLibrary = async (library) => {

        isSearching.value = true;
        await nextTick();

        currentQuestions.value = null;
        currentQuizzes.value = null;
        isSelectedQuiz.value = false;
        selectedQuizId.value = null;

        //get public quizzes list initially
        try {
            const response = await axios.get(route('quiz.getQuizzes'), {
                params: {
                    quiz_library: library
                }
            });

            if (response.data) {
                currentQuizzes.value = response.data;
            } else {
                alert("failed to get the reusable quizzes")
            }
        } catch (error) {
            console.error('Error getting reusable quizzes: ', error);
        }finally {
            setTimeout(()=>{
                isSearching.value = false
            }, 1000);
        }
    }

    const selectedQuizId = ref(null);
    const selectQuiz = async (quiz_id) => {

        console.log("quiz id: ", quiz_id);
        selectedQuizId.value = quiz_id; 
        isSearching.value = true;
        isSelectedQuiz.value = true;

        await nextTick();

        //get public quizzes list initially
        try {
            const response = await axios.get(route('quiz.getQuestions', quiz_id), {
                params: {
                    id: quiz_id
                }
            });

            if (response.data) {
                console.log("Quiz Questions: ", response.data);
                currentQuestions.value = response.data;
                console.log("Questions: ", currentQuestions.question_bank);

            } else {
                alert("failed to get the reusable quizzes")
            }
        } catch (error) {
            console.error('Error getting reusable quizzes: ', error);
        }finally {

            setTimeout(()=>{
                isSearching.value = false;
            }, 1000);

            
        }
    }

    const isAdding = ref({});
    const storeReuseQuestion = async (questionBankId) => {

        isAdding.value[questionBankId] = true; 

        try {

            const response = await axios.post(route('quiz.question.storeReusable'), {
                quiz_id: currentQuizId.value,
                question_bank_id: questionBankId,
            });

            if(response.data.success){
                Swal.fire({
                    icon: 'success',
                    title: 'Question added!',
                    toast: true,
                    position: 'top-end',
                    timer: 1500,
                    showConfirmButton: false,
                });

                emit('successQuestionAdded');
            }
           
        } catch (error) {
            if (error.response?.status === 409) {
                Swal.fire({
                    icon: 'info',
                    title: 'Already added',
                    toast: true,
                    position: 'top-end',
                    timer: 1500,
                    showConfirmButton: false,
                });
            }else{
                console.log("Error adding reusabe question: ", error);
            }
        } finally{
            isAdding.value[questionBankId] = false; 
        }
    }


    const isBulkAdding = ref(false);
    const storeBulkReuseQuestion = async () => {

        isBulkAdding.value = true;

        try {

            const response = await axios.post(route('quiz.question.storeReusableBulk'), {
                target_quiz_id: currentQuizId.value,
                source_quiz_id: selectedQuizId.value,
            });

            if(response.data.success){
                Swal.fire({
                    icon: 'success',
                    title: 'All Questions added!',
                    toast: true,
                    position: 'top-end',
                    timer: 1500,
                    showConfirmButton: false,
                });

                emit('successQuestionAdded');
            }
           
        } catch (error) {
            if (error.response?.status === 409) {
                Swal.fire({
                    icon: 'info',
                    title: 'All questions from this quiz are already added',
                    toast: true,
                    position: 'top-end',
                    timer: 1500,
                    showConfirmButton: false,
                });
            }else if(error.response?.status === 404){
                Swal.fire({
                    icon: 'info',
                    title: 'The selected quiz has no questions to reuse.',
                    toast: true,
                    position: 'top-end',
                    timer: 1500,
                    showConfirmButton: false,
                });
            }else{
                console.log("Error adding reusabe question: ", error);
            }
        } finally{

            setTimeout(() => {
                isBulkAdding.value = false;  
            }, 1000);
            
        }
    }



    
    onMounted(()=> {
        if(props.quizzes){
            console.log("Quizzes from props: ", props.quizzes);
            currentQuizzes.value = [...props.quizzes];
        }

        if(props.currentQuiz_id){
            currentQuizId.value = props.currentQuiz_id;
            console.log("Quiz ID: " , props.currentQuiz_id);
        }

    });



</script>
