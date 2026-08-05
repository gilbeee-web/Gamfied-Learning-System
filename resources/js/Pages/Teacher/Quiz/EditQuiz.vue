<template>

    <div class="h-screen flex flex-col gap-[1%] bg-gray-100 text-gray-800">
        <!-- header -->
        <div class="w-full h-[10%] p-5 flex justify-between rounded-md shadow-md bg-white">

            <div class="flex items-center">
                <button 
                    class=" text-2xl font-bold px-5 py-2 cursor-pointer"
                    @click="quizBack"
                    type="button"
                >
                    <img :src="backBtn" alt="" class="object-contain w-8 h-auto invert">
                </button>
                <span class="font-bold text-2xl" style="color: #009B50;">Quiz Editor</span>
            </div>

            <div class="flex items-center gap-x-5">

                <button 
                    class="border rounded-lg font-bold px-5 py-2 flex gap-x-3 bg-transparent items-center cursor-pointer"
                    @click="openQuestionPreview"
                    type="button"
                >
                    <img :src="previewBtn" alt="" class="object-contain w-5 h-auto">
                    Preview
                </button>


                <button 
                    class="border rounded-lg text-white bg-[#0B5230] font-bold px-5 py-2 flex gap-x-3 items-center cursor-pointer"
                    @click="publishQuiz"
                    type="button"
                >
                    <img :src="publishBtn" alt="" class="object-contain w-5 h-auto">
                    Publish
                </button>
            </div>
           
        </div>


        <div 
            class="flex flex-1 gap-[2%] overflow-hidden px-3"
        >
            
            <div class="mt-5 h-[80%] flex flex-1 flex-col bg-[#469E64] rounded-xl shadow p-5" v-if="quizData && quizData.quiz_questions.length === 0">

                <!-- Bulk update & search -->
                <div class="w-full flex justify-center items-center mb-6">
                    <div class="w-full">
                        <h1 class="font-bold text-[#F0F8FF]">Search questions from Quiz Library</h1>  

                       <div 
                            class="border border-gray-400 rounded-md w-full py-3 px-3 text-gray-600 bg-white cursor-pointer hover:bg-gray-100 transition"
                            @click="openReuseQuestionModal"
                        >
                            Enter topic name...
                        </div>
                    </div>
                </div>

                <div class="border border-dashed border-gray-300 bg-[#F0F8FF] rounded-xl p-10 text-center">
                    <p class="text-lg font-semibold text-gray-700 mb-3">Create your first question</p>
                    <p class="text-sm text-gray-500 mb-6">Choose the type of question you want to make:</p>

                    <!-- Question Type Cards -->
                    <div class="grid grid-cols-2 gap-6 max-w-md mx-auto">
                    
                        <!-- Multiple Choice -->
                        <button 
                            @click="selectQuestionType('multiple_choice')"
                            class="border-2 border-gray-300 hover:border-green-600 rounded-xl p-6 shadow-sm hover:shadow-md transition-all cursor-pointer"
                        >
                            <div class="flex flex-col items-center space-y-2">
                                <div class="w-12 h-12 bg-green-100 flex items-center justify-center rounded-full">
                                <span class="text-green-700 font-bold text-lg">A</span>
                                </div>
                                <h3 class="font-semibold text-gray-700">Multiple Choice</h3>
                                <p class="text-xs text-gray-500">Select the correct answer from given choices</p>
                            </div>
                        </button>

                        <!-- Fill in the Blank -->
                        <button 
                            @click="selectQuestionType('fill_blank')"
                            class="border-2 border-gray-300 hover:border-green-600 rounded-xl p-6 shadow-sm hover:shadow-md transition-all cursor-pointer"
                        >
                            <div class="flex flex-col items-center space-y-2">
                                <div class="w-12 h-12 bg-green-100 flex items-center justify-center rounded-full">
                                <span class="text-green-700 font-bold text-lg">_</span>
                                </div>
                                <h3 class="font-semibold text-gray-700">Fill in the Blank</h3>
                                <p class="text-xs text-gray-500">Type the correct answer instead of choosing</p>
                            </div>
                        </button>
                    </div>
                </div>
            </div>
            
            <!-- Content -->
            <div 

                v-else
                ref="scrollContainer" 
                class="flex-1 overflow-y-auto px-5 pb-5 scrollbar-hide"
                :class="isScrolling ? 'py-0': 'py-5'"
            >
                

                <div class="rounded-xl shadow-md p-5 bg-[#469E64] sticky top-0 z-50">

                    <div v-if="!isScrolledPast" class="flex justify-between items-center">

                        <div class="flex flex-col gap-y-3">
                            <h1 class="font-bold text-white">Search questions from Quiz Library</h1>  

                            <div 
                                class="border border-gray-400 rounded-md w-full py-3 px-3 text-gray-600 bg-white cursor-pointer hover:bg-gray-100 transition"
                                @click="openReuseQuestionModal"
                            >
                                Enter topic name...
                            </div>
                        </div>

                        <div class="flex flex-col gap-y-3">
                            <h1 class="font-bold text-white">Bulk update questions</h1>

                            <div class="flex gap-x-5 items-center">

                                <div class="relative">
                                    <button 
                                        @click="toggleDropdownBulk('time')" 
                                        class="border py-1 px-2 rounded-lg bg-white flex justify-between items-center w-25"
                                        >
                                        <span>Time</span>

                                        <span>
                                            <img
                                                :class="[
                                                    'object-contain w-5 h-5 transition-transform duration-200 invert',
                                                    openDropdownType === 'time' ? 'rotate-180' : 'rotate-0'
                                                ]"
                                                :src="dropdownBtn"
                                                alt=""
                                            />
                                        </span>
                                    </button>


                                    <div 
                                        class="dropdown-menu absolute top-full mt-1 w-20 md:w-35 lg:w-30 origin-top-right rounded-md shadow-lg bg-white ring-1 ring-black ring-opacity-5 z-50"
                                        v-if="openDropdownType === 'time'"
                                    >
                                        <ul class="py-1">
                                            <li class="px-4 py-2 cursor-pointer hover:bg-gray-100" @click="updateQuestionSettingBulk(10)">
                                                10 seconds
                                            </li>

                                            <li class="px-4 py-2 cursor-pointer hover:bg-gray-100" @click="updateQuestionSettingBulk(20)">
                                                20 seconds
                                            </li>

                                            <li class="px-4 py-2 cursor-pointer hover:bg-gray-100" @click="updateQuestionSettingBulk(30)">
                                                30 seconds
                                            </li>
                                        </ul>
                                    </div>
                                </div>
                                


                             
                               

                                <div class="relative">
                                    <button 
                                        @click="toggleDropdownBulk('points')" 
                                        class="border py-1 px-2 rounded-lg bg-white flex justify-between items-center w-25"
                                    >
                                        <span>Points</span>
                                        <span>
                                            <img
                                                :class="[
                                                    'object-contain w-5 h-5 transition-transform duration-200 invert',
                                                    openDropdownType === 'points' ? 'rotate-180' : 'rotate-0'
                                                ]"
                                                :src="dropdownBtn"
                                                alt=""
                                            />
                                        </span>
                                    </button>

                                    <div 
                                        class="dropdown-menu absolute top-full mt-1 origin-top-right rounded-md shadow-lg bg-white ring-1 ring-black ring-opacity-5 z-50"
                                        v-if="openDropdownType === 'points'"
                                    >
                                        <ul class="py-1">
                                            <li class="px-4 py-2 cursor-pointer hover:bg-gray-100" @click="updateQuestionSettingBulk(1)">
                                                1 point
                                            </li>

                                            <li class="px-4 py-2 cursor-pointer hover:bg-gray-100" @click="updateQuestionSettingBulk(2)">
                                                2 points
                                            </li>

                                            <li class="px-4 py-2 cursor-pointer hover:bg-gray-100" @click="updateQuestionSettingBulk(5)">
                                                5 points
                                            </li>

                                            <li class="px-4 py-2 cursor-pointer hover:bg-gray-100" @click="updateQuestionSettingBulk(10)">
                                                10 points
                                            </li>
                                        </ul>
                                    </div>

                                </div>
                                

                                

                            </div>

                        </div>
                  
                    </div>

                    <div class="flex justify-between items-center" v-else>

                        <div class="flex gap-x-2 items-center">
                            <span class="font-bold text-xl text-white"> {{ totalQuestions }} Questions </span>
                            <span class="text-xl text-white">({{ totalPoints }} points)</span> 
                        </div>


                        <div class="flex flex-col gap-y-3 items-center">
                            <div class="flex flex gap-x-3">

                                <button 
                                    class="border rounded-lg text-white font-bold px-5 py-2 cursor-pointer" style="background-color: #005C9B;"
                                    @click="openReuseQuestionModal"
                                    type="button"
                                >
                                    Search questions
                                </button>

                                <button 
                                    class="border rounded-lg text-white font-bold bg-[#0B5230] px-5 py-2 cursor-pointer"
                                    @click="toggleDropdown"
                                    type="button"
                                >
                                    + New question
                                </button>
                            </div>
                           
                        </div>
                    

                    </div>
                </div>

               

                <div class="flex items-center justify-between pt-10 pb-3">
                    <div class="flex gap-x-2 items-center">
                        <span class="font-bold text-xl"> {{ totalQuestions }} Questions </span>
                        <span class="text-xl">({{ totalPoints }} points)</span> 
                    </div>

                    <div class="relative">
                        <button 
                            class="border rounded-lg text-white font-bold bg-[#0B5230] px-5 py-2 cursor-pointer"
                            @click="toggleDropdown"
                            type="button"
                        >
                            + New question
                        </button>


                        <div 
                            class="dropdown-menu absolute top-10 md:top-15 lg:top-12 w-20 md:w-35 lg:w-40 origin-top-right rounded-md shadow-lg bg-white ring-1 ring-black ring-opacity-5 z-50"
                            v-if="isDropdownOpen"
                        >
                            <ul class="py-1">
                                <li class="px-4 py-2 cursor-pointer hover:bg-gray-100" @click="selectQuestionType('multiple_choice')">
                                    Multiple Choice
                                </li>

                                <li class="px-4 py-2 cursor-pointer hover:bg-gray-100" @click="selectQuestionType('fill_blank')">
                                    Fill in the blanks
                                </li>
                            </ul>
                        </div>



                    </div>
                </div>


                <div class="flex flex-col gap-y-5" v-if="quizData">
                    <div
                        class="rounded-xl shadow-md flex flex-col gap-y-3 bg-white"
                        v-for="(item,index) in quizData.quiz_questions"
                        :key="item.id"
                    >

                        <div class="flex justify-between bg-[#469E64] shadow-md p-3">

                            <div class="flex gap-x-5">
                                <span class="text-lg text-white font-semibold">
                                    Q{{ index+1 }}. 
                                    <span v-if="item.question_bank.type === 'multiple_choice'">Multiple Choice</span>
                                    <span v-else>Fill in the blanks</span>
                                </span>
                            </div>
                            
                            <div class="flex gap-x-5">

                                <button 
                                    class="flex gap-x-2 border rounded px-3 py-1 text-sm font-medium bg-white hover:bg-gray-100 cursor-pointer"
                                    @click="duplicateQuestion(item.question_bank.id)"
                                >
                                    <img :src="duplicateBtn" alt="" class="object-contain w-5 h-auto">
                                    Duplicate
                                </button>

                                <button 
                                    @click="editQuestion(item.id, item.question_bank.type)"
                                    class="flex gap-x-2 border rounded px-3 py-1 text-sm bg-white font-medium hover:bg-gray-100 cursor-pointer"
                                >
                                    <img :src="editBtn" alt="" class="object-contain w-5 h-auto">
                                        Edit
                                </button>

                                <button 
                                    class="flex gap-x-2 border rounded px-3 py-1 text-sm font-medium bg-white hover:bg-gray-100 cursor-pointer"
                                    @click="deleteQuestion(item.id)"
                                >
                                    <img :src="deleteBtn" alt="" class="object-contain w-5 h-auto">
                                        Delete
                                </button>
                            </div>
                        </div>

                        <div class="p-3">
                            <div class="text-2xl py-2 flex flex-col">
                                <span v-if="item.question_bank.question_image">
                                    <img :src="`/storage/${item.question_bank.question_image}`" alt="Question image" class="object-contain w-25 h-25">
                                </span>
                                <h1>{{ item.question_bank.question_text }}</h1>
                            </div>

                            <div>
                                <span class="italic" v-if="item.question_bank.type === 'multiple_choice'">Answer choices</span>
                                <span class="italic" v-else>Answer</span>

                                <div 
                                    class="grid grid-cols-2 py-2" 
                                    v-if="item.question_bank.quiz_choices && item.question_bank.quiz_choices.length"
                                >

                                    
                                    <span 
                                        class="flex gap-x-2 text-lg items-center"
                                        v-for="(choice, cIndex) in item.question_bank.quiz_choices"
                                        :key="choice.id"
                                    >  
                                        <span :class="choice.is_correct ? 'text-green-600' : 'text-red-600'">
                                            {{ choice.is_correct ? '✓' : '✗' }}
                                        </span>

                                        <span v-if="choice.choice_image">
                                            <img :src="`/storage/${choice.choice_image}`" alt="" class="object-contain w-20 h-20">
                                        </span>
                                        
                                        
                                        <span>{{ choice.choice_text }}</span>
                                    </span>
                                </div>
                            </div>
                        </div>
                        
                        
                        <div class="flex gap-x-3 bg-gray-200 p-3">

                            <select 
                                class="border py-2 px-3 rounded-md bg-white"
                                v-model="item.time_limit_seconds"
                                @change="updateQuestionSettings(item.id, { time_limit_seconds: item.time_limit_seconds })"
                            >
                                <option value="10">10 Seconds</option>
                                <option value="20">20 Seconds</option>
                                <option value="30">30 Seconds</option>
                            </select>

                            <select 
                                class="border py-2 px-3 rounded-md bg-white"
                                v-model="item.points"
                                @change="updateQuestionSettings(item.id, { points: item.points })"
                            >
                                <option value="1">1 point</option>
                                <option value="2">2 points</option>
                                <option value="5">5 points</option>
                                <option value="10">10 points</option>
                            </select>
                        </div>
                    </div>
                </div>
            </div>

            <!-- sidebar -->
            <div class="w-1/3 h-full overflow-hidden">

                <form @submit.prevent="publishQuiz" enctype="multipart/form-data" class="flex flex-col gap-y-5 pt-5">
                    <div class="rounded-xl shadow-md p-5 bg-gray-200">
                        <div 
                            class="cursor-pointer w-full flex justify-center"
                            @click="$refs.fileInput.click()"
                        >

                            <div class="relative w-full h-40" v-if="quizImage">
                                <img 
                                    :src="quizImage" 
                                    alt="Quiz cover"
                                    class="absolute inset-0 w-full h-full object-cover rounded-lg"
                                >
                            </div>

                            <div 
                                v-else
                                class="w-full h-40 bg-gray-100 border-2 border-dashed border-gray-400 rounded-lg flex items-center justify-center text-2xl text-gray-500"
                            >

                                + Add cover image
                            </div>

                            

                            <input type="file" @change="onFileChange" class="hidden" ref="fileInput"  />
                        </div>
                    </div>


                    <div class="border rounded-xl shadow-md p-5 bg-white p-5">

                        <div v-if="quizData">
                            <div class="flex gap-x-5 items-center">
                                <input
                                    v-model="form.title"
                                    type="text"
                                    placeholder="Enter quiz title..."
                                    class="
                                        px-4 py-5 font-bold
                                        rounded-lg border border-gray-400 shadow-md
                                        focus:border-indigo-500 focus:ring focus:ring-indigo-200
                                        bg-white w-full text-center lg:text-2xl lg:h-[30px]
                                    "
                                />
                            </div>

                            <div class="pt-3">
                                <textarea
                                    v-model="form.description"
                                    placeholder="Enter quiz description (optional)"
                                    class="w-full h-15 p-3 border border-gray-400 rounded-lg resize-none focus:border-indigo-500 focus:ring focus:ring-indigo-200"
                                ></textarea>
                            </div>

                            
                            <div class="py-2 flex gap-x-2 items-center">
                                <span class="text-lg font-semibold">Grade Level: </span>
                                <select class="border py-2 px-3 rounded-md" v-model="form.grade_level_id">
                                    <option value="1">Grade 1</option>
                                    <option value="2">Grade 2</option>
                                    <option value="3">Grade 3</option>
                                </select>
                            </div>

                            <span class="text-lg font-semibold">Visibility</span>
                            <div class="flex flex-col gap-y-5">
                                
                                <div class="border p-2 flex gap-x-3 rounded-lg items-center">
                                    <input 
                                        type="radio" 
                                        class="w-6 h-6 accent-gray-600 cursor-pointer"
                                        name="visibility" 
                                        value="public" 
                                        v-model="form.visibility"
                                    >

                                    <div class="flex flex-col">
                                        <span class="text-md">Publicly Visible</span>
                                        <span class="text-sm text-gray-400">This quiz will be publicly available in the Quiz Library</span>
                                    </div>
                                </div>

                                <div class="border p-2 flex gap-x-3 rounded-lg items-center">
                                    <input 
                                        type="radio" 
                                        class="w-6 h-6 accent-gray-600 cursor-pointer"
                                        name="visibility" 
                                        value="private" 
                                        v-model="form.visibility"
                                    >

                                    <div class="flex flex-col">
                                        <span class="text-md">Private</span>
                                        <span class="text-sm text-gray-400">This quiz will be visible only by you</span>
                                    </div>
                                </div>
                            </div>



                        </div>
                       

                    </div>


                </form>
                

                
            </div>
        </div>




        <div v-if="openQuestionEditor">
            <QuestionEditor 
                :question_type="selectedQuestionType" 
                :quiz_id="quizData.id"
                @success-quiz-store="closeQuestionEditor"
                :isEdit="isEdit"
                :question_data="selectedQuestion_data"
                @closeQuestionModal="closeQuestionEditor"
            />
        </div>

        <div v-if="isOpenReuseQ">
            <ReuseQuestionForm 
                :quizzes="reusableQuizzes"
                :current-quiz_id="quizData.id"
                @successQuestionAdded="refreshQuizData"
                @close-reuse-question-modal="() => isOpenReuseQ = false"
            />
        </div>



        <div v-if="isQuestionPreview">
            <QuestionPreview 
                :questions="questions"
                @close-question-preview="() => isQuestionPreview = false"
            />
        </div>

    </div>

    <FlashMessage />
    

 
    

</template>

<script setup>
    import { computed, defineProps, nextTick, onBeforeUnmount, onMounted,ref,watch } from 'vue';
    import QuestionEditor from '../../../Components/Forms/QuestionEditor.vue';
    import ReuseQuestionForm from '../../../Components/Forms/ReuseQuestionForm.vue';
    import QuestionPreview from '../../../Components/container/PreviewQuestion.vue';
    import FlashMessage from '../../../Components/FlashMessage.vue';
    import { router, useForm } from '@inertiajs/vue3';
    import { route } from 'ziggy-js';
    import axios from 'axios';
    import Swal from 'sweetalert2';
    
    const props = defineProps({
        quiz: [Array,Object]
    });

    const loading_gif = '/images/common/gif/loading.gif';
    const checkBtn = '/images/common/buttons/checkBtn.png';

    const deleteBtn = '/icons/deleteBtn.png';
    const duplicateBtn = '/icons/duplicateBtn.png';
    const editBtn = '/icons/editBtn.png';
    const dropdownBtn = '/icons/drop-down.png';
    const dropUpBtn = '/icons/drop-up.png';
    const backBtn = '/icons/backBtn.png';

    const previewBtn = '/icons/preview-icon.png';
    const publishBtn = '/icons/publish-icon.png'


    const form = useForm({
        title: '',
        description: '',
        visibility: '',
        quiz_image: '',
        grade_level_id: 0
    });


    const isDropdownOpen = ref(false);


    const toggleDropdown = () =>{
        isDropdownOpen.value = !isDropdownOpen.value;
    }


    const openDropdownType = ref(null);
    const toggleDropdownBulk = (type) => {
        openDropdownType.value = openDropdownType.value === type ? null : type
    }


    const openQuestionEditor = ref(false);
    const selectedQuestionType = ref('');

    const isEdit = ref(false);

    //open question editor
    const selectQuestionType = (type) => {
        isEdit.value = false;
        isDropdownOpen.value = false;
        openQuestionEditor.value = true;
        selectedQuestionType.value = type;
    }


    const closeQuestionEditor = () => {
        isDropdownOpen.value = false;
        isEdit.value = false;
        openQuestionEditor.value = false;
    }

   

    //open question editor with specific question data 
    const selectedQuestion_data = ref(null);
    const editQuestion = async (id, type) => {

        try {
            const response = await axios.get(route('quiz.question.edit', id));
            selectedQuestion_data.value = response.data;

            if(selectedQuestion_data.value){
                isEdit.value = true;
                openQuestionEditor.value = true;
                selectedQuestionType.value = type;
            }else{
                alert('question data is null!');
            }

         
        }catch(error){
            console.log("Error getting question data: ", error);
        }
    }

    const isQuestionPreview = ref(false);
    const questions = ref(null);
    const openQuestionPreview = async () =>{
        
        try {
            const response = await axios.get(route('quiz.getQuestions', quizData.value.id));
            questions.value = response.data;

            if(questions.value){
                isQuestionPreview.value = true
                openQuestionEditor.value = false;
            }else{
                alert('questions is null!');
            }
         
        }catch(error){
            console.log("Error getting question data: ", error);
        }
    }







    const isOpenReuseQ = ref(false);
    const reusableQuizzes = ref(null);  
    const openReuseQuestionModal = async () => {
        //get public quizzes list initially
        try {
            const response = await axios.get(route('quiz.getQuizzes'), {
                params: {
                    quiz_library: 'public_library'
                }
            });

            if (response.data) {
                reusableQuizzes.value = response.data;
                isOpenReuseQ.value = true;
            } else {
                alert("failed to get the reusable quizzes")
            }
        } catch (error) {
            console.error('Error getting reusable quizzes: ', error);
        }
    }


    
    const duplicateQuestion = async (question_id) => {

        console.log("Duplicate question");

        try {

            console.log("quiz_id: ", quizData.value.id);
            console.log("Question bank id: ", question_id);

            const response = await axios.post(route('quiz.question.duplicate'), {
                quiz_id: quizData.value.id,
                question_bank_id: question_id,
            });

            if(response.data.success){
                Swal.fire({
                    icon: 'success',
                    title: 'Question duplicated!',
                    toast: true,
                    position: 'top-end',
                    timer: 1500,
                    showConfirmButton: false,
                });

                refreshQuizData();
            }
           
        } catch (error) {
            console.log("Error adding reusabe question: ", error);
        }

    }


    const deleteQuestion = async (question_id) => {


        const result = await Swal.fire({
            title: 'Are you sure?',
            text: "This question will be removed from the quiz.",
            icon: 'warning',
            showCancelButton: true,
            confirmButtonColor: '#ef4444', 
            cancelButtonColor: '#6b7280',  
            confirmButtonText: 'Yes, delete it!',
            cancelButtonText: 'Cancel',
        });

        
        if (!result.isConfirmed){
            return;
        } 


        try {

            const response = await axios.delete(route('quiz.question.destroy', question_id));

            if(response.data.success){
                Swal.fire({
                    icon: 'success',
                    title: 'Question deleted!',
                    toast: true,
                    position: 'top-end',
                    timer: 1500,
                    showConfirmButton: false,
                });

                refreshQuizData();
            }
           
        } catch (error) {
            console.log("Error adding reusabe question: ", error);
        }
    }



    const updateQuestionSettings = async (quizQuestionId, payload) => {
        try {
            const response = await axios.put(route('quiz.question.settings.update', quizQuestionId), payload);

            if (response.data.success) {
                console.log(response.data.message);
            } else {
                console.error('Failed to update question settings:', response.data.message);
            }
        } catch (error) {
            console.error('Error updating question settings:', error);
        }
    };


    const updateQuestionSettingBulk = async (value) => {

        let data = {};

        const payload = {};

        if (openDropdownType.value === 'time') {
            payload.time_limit_seconds = value;
        } else if (openDropdownType.value === 'points') {
            payload.points = value;
        }

        try {
            const response = await axios.put(route('quiz.question.settings.updateBatch', quizData.value.id),payload);

            if (response.data.success) {
                Swal.fire({
                    icon: 'success',
                    title: `Questions ${openDropdownType.value} updated successfully!`,
                    toast: true,
                    position: 'top-end',
                    timer: 2000,
                    showConfirmButton: false,
                });

                openDropdownType.value = '';
                refreshQuizData();
            } else {
                console.error('Failed to update question settings:', response.data.message);
            }
        } catch (error) {
            console.error('Error updating question settings:', error);
        }
    };



    const quizImage = ref('');

    const onFileChange = (event) => {
        const file = event.target.files[0]
        if (file) {
            quizImage.value = URL.createObjectURL(file)
            form.quiz_image = file;
        } else {
            quizImage.value = '';
            form.quiz_image = null;
        }
    }



  
    
    
    const publishQuiz = async () => {

        if(form.title === ''){
            const result = await Swal.fire({
                title: 'No Quiz Title?',
                text: "You haven't entered a title for this quiz. Do you want to continue with an untitled quiz?",
                icon: 'warning',
                showCancelButton: true,
                confirmButtonColor: '#ef4444', 
                cancelButtonColor: '#6b7280',  
                confirmButtonText: 'Yes, continue',
                cancelButtonText: 'Go back',
            });

            
            if (!result.isConfirmed){
                return;
            } 

        }

        if(quizData.value.id){
            form
            .transform(data => ({ ...data, _method: 'put' }))
            .post(route('quiz.publish', quizData.value.id),{
                onSuccess: () => {
                    form.reset();
                    console.log("Successfully publish quiz!");
                },
                onError: (errors) => {
                    console.error('Validation errors:', errors); // Inspect the errors
                },
                onFinish: () => {
                    console.log('Form request finished');
                },
                onBefore: () => {
                    console.log('Submitting...');
                }
            });
        }


      
    }



    const quizData = ref(null);
    onMounted(async ()=>{
        window.bgm.muted = true;
        if(props.quiz){
            quizData.value = props.quiz;

            form.title = quizData.value.title === 'Untitled Quiz' ? '' : quizData.value.title;
            form.description = quizData.value.description;
            form.visibility = quizData.value.visibility;
            form.grade_level_id = quizData.value.grade_level_id;

            if(quizData.value.quiz_image){
                quizImage.value = `/storage/${quizData.value.quiz_image}`;
                form.quiz_image = null;
            }else{
                quizImage.value = null;
                form.quiz_image = null;
            }

            console.log("Quiz Data: ", props.quiz);
        }else{
            alert('no Quiz found');
        }

        await nextTick();
        if (scrollContainer.value) {
            scrollContainer.value.addEventListener('scroll', handleScroll);
        } else {
            console.warn("scrollContainer not rendered yet");
        }
    });


    watch(() => props.quiz, (newQuiz) => {
        quizData.value = newQuiz;
    });


    const refreshQuizData = async () => {
        try {
            const response = await axios.get(route('quiz.refresh', quizData.value.id));
            quizData.value = response.data; // updated with new questions
        } catch (error) {
            console.error("Failed to refresh quiz data:", error);
        }
    };


    const totalQuestions = computed(() => {
        if (!quizData.value || !quizData.value.quiz_questions) {
            return 0;
        }
        return quizData.value.quiz_questions.length;
    });

    // Compute sum of points
    const totalPoints = computed(() => {
        if (!quizData.value || !quizData.value.quiz_questions) {
            return 0;
        }

        let sum = 0;
        for (const question of quizData.value.quiz_questions) {
            if (question.points) {
                sum += Number(question.points) || 0;
            }
        }
        return sum;
    });

    // Total time for all questions
    const totalTime = computed(() => {
        if (!quizData.value || !quizData.value.quiz_questions) {
            return 0;
        }

        let sum = 0;
        for (const question of quizData.value.quiz_questions) {
            sum += Number(question.time_limit_seconds) || 0;
        }
        return sum;
    });


    const totalTimeFormatted = computed(() => {
        const seconds = totalTime.value || 0;
        const minutes = Math.floor(seconds / 60);
        const remainingSeconds = seconds % 60;

        // If total time is less than 60 seconds
        if (minutes === 0) {
            return `${remainingSeconds} sec`;
        }

        // If exact number of minutes
        if (remainingSeconds === 0) {
            return `${minutes} mins`;
        }

        // Otherwise show both
        return `${minutes} mins ${remainingSeconds} sec`;
    });




    const quizBack = () => {
        router.post(route('quiz.back'), { quiz_id: props.quiz.id });
    }


    const scrollContainer = ref(null);
    const isScrolledPast = ref(false);
    const isScrolling = ref(false);
    const scrollTimeout = ref(null)

    const handleScroll = () => {
        if (!scrollContainer.value) return
        const triggerHeight = window.innerHeight; // px — change this as you want

        const scrollTop = scrollContainer.value.scrollTop

        if(scrollTop > 0){
            // alert("scrolling");
            isScrolling.value = true;
        }else{
            isScrolling.value = false;
        }

        clearTimeout(scrollTimeout.value)

        scrollTimeout.value = setTimeout(() => {
            isScrolledPast.value = scrollTop > triggerHeight
        }, 500) 
    }

    onBeforeUnmount(() => {
        scrollContainer.value?.removeEventListener('scroll', handleScroll)
    });

</script>


<style scoped>

/* Hide scrollbar but still allow scrolling */
.scrollbar-hide::-webkit-scrollbar {
  display: none;
}
.scrollbar-hide {
  -ms-overflow-style: none;  /* IE and Edge */
  scrollbar-width: none;     /* Firefox */
}

</style>