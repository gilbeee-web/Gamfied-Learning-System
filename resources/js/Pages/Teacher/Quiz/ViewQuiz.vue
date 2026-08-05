<template>
    <TeacherLayout :username="props.username" :profile_pic="props.profile_pic" :tab-name="tabName">

        <div class="px-3 pt-3 w-full flex justify-between items-center">
            <button 
                class="py-1 cursor-pointer"
                @click="goToQuizList"
            >
                <img :src="backBtn" alt="" class="object-contain w-8 h-8 invert">
            </button>            
        </div>

        <div class="px-10 pt-5" v-if="selectedQuiz">
            <div class="flex flex-col gap-y-5">
                
                <div class="flex gap-x-3 items-center">
                    <div class="shadow-md bg-white border rounded h-25 w-auto overflow-hidden">
                        <img 
                            class="w-full h-30 object-cover rounded"
                            :src="selectedQuiz.quiz_image ? `/storage/${selectedQuiz.quiz_image}` : '/images/common/logo/mathtatag-logo.png'"  
                            alt=""
                        >
                    </div>

                    <div class="flex flex-col gap-y-1">
                        <div class="flex gap-x-3">
                            <span class="text-2xl font-bold">{{ selectedQuiz.title }}</span>
                            <span v-if="selectedQuiz.status === 'draft'">
                                {{ selectedQuiz.status }}
                            </span>
                        </div>    
                        

                        <div class="flex gap-x-3">
                            <span class="text-lg">Grade {{ selectedQuiz.grade_level_id }}</span>
                            <span class="text-lg">{{ selectedQuiz.visibility }}</span>
                        </div>
                    </div>
                </div>

                <div v-if="selectedQuiz.description">
                    <span class="text-lg">{{ selectedQuiz.description }}</span>
                </div>

                <div class="w-full flex justify-between">
                    
                    <div v-if="!props.isOwnQuiz">
                        <button 
                            class="flex gap-x-2 border rounded-xl shadow-md px-3 py-2 bg-white text-lg font-semibold hover:bg-gray-100 cursor-pointer"
                            @click="quizAction('duplicate')"
                        >
                            <img :src="duplicateBtn" alt="" class="object-contain w-5 h-auto">
                                Copy
                        </button>
                    </div>

                    <div class="flex gap-x-3" v-else>    
                        <button 
                            class="flex gap-x-2 border rounded-xl shadow-md px-3 py-2 bg-white text-lg font-semibold hover:bg-gray-100 cursor-pointer"
                            @click="quizAction('duplicate')"
                        >
                            <img :src="duplicateBtn" alt="" class="object-contain w-5 h-auto">
                                Copy
                        </button>
                        

                        <button 
                            class="flex gap-x-2 border rounded-xl shadow-md px-3 py-2 bg-white text-lg font-semibold hover:bg-gray-100 cursor-pointer"
                            @click="quizAction('edit')"
                        >
                            <img :src="editBtn" alt="" class="object-contain w-5 h-auto">
                                Edit
                        </button>

                        <div class="relative" ref="dropdownRef">
                            <button 
                                class="flex gap-x-2 border rounded-xl shadow-md px-3 py-3 bg-white text-lg font-semibold hover:bg-gray-100 cursor-pointer"
                                @click="toggleDropdown"
                            >
                                <img :src="moreBtn" alt="" class="object-contain w-5 h-auto invert">
                            </button>

                            <div 
                                class="dropdown-menu absolute top-10 md:top-15 lg:top-12 w-20 md:w-35 lg:w-40 origin-top-right rounded-md shadow-lg bg-white ring-1 ring-black ring-opacity-5 z-50"
                                v-if="isDropdownOpen"
                            >
                                <ul class="py-2">
                                    <li class=" flex gap-x-2 px-4 py-2 cursor-pointer hover:bg-gray-100" @click="quizAction('delete')">
                                        <img :src="deleteBtn" alt="" class="w-5 h-5">
                                        <span>Delete</span>
                                    </li>

                                    <li class=" flex gap-x-2 items-center px-4 py-2 cursor-pointer hover:bg-gray-100" @click="quizAction('archive')">
                                        <img :src="archiveBtn" alt="" class="w-5 h-5 invert">
                                        <span>Archive</span>
                                    </li>
                                </ul>
                            </div>
                        </div>
                        
                    </div>


                    <div class="flex gap-x-3" v-if="selectedQuiz.status === 'published'">    
                        <button 
                            class="flex gap-x-2 border rounded-xl shadow-md px-3 py-2 bg-white text-lg font-semibold hover:bg-gray-100 cursor-pointer"
                            @click="openQuestionPreview"
                        >
                            <img :src="viewBtn" alt="" class="object-contain w-5 h-auto invert">
                                Preview
                        </button>

                        <button 
                            class="flex gap-x-2 border rounded-xl shadow-md px-3 py-2 bg-green-500 text-lg text-white font-semibold hover:bg-green-600 cursor-pointer"
                            @click="showAssignQuizForm"
                        >
                            <img :src="startBtn" alt="" class="object-contain w-5 h-auto">
                                Assign Quiz
                        </button>
                    </div>                    
                </div>
            </div>


            <div class="my-10 shadow-md bg-white rounded-xl p-3 flex flex-col gap-y-5">

                <div class="">
                    <span class="text-2xl font-bold">{{ selectedQuiz.question_count }} questions</span>
                </div>


                <div 
                    class="rounded-xl shadow-md flex flex-col bg-white"
                    v-for="(item,index) in selectedQuiz.quiz_questions"
                >
                    <div class="flex justify-between bg-gray-200 p-3">

                        <div class="flex gap-x-10 items-center">
                            <span class="text-lg font-semibold">
                                Q{{ index+1 }}. 
                                <span v-if="item.question_bank.type === 'multiple_choice'">Multiple Choice</span>
                                <span v-else>Fill in the blanks</span>
                            </span>

                            <ul class="flex gap-x-2 text-gray-700">
                                <li>•</li>
                                <li>{{ item.points }} points</li>
                                <li></li>
                                <li>•</li>
                                <li>{{ timeFormatted(item.time_limit_seconds)}}</li>
                            </ul>

                        </div>
                        
                        <div class="flex gap-x-5">

                            <button 
                                class="flex gap-x-2 border rounded px-3 py-1 text-sm font-medium hover:bg-gray-100 cursor-pointer"
                                @click="previewSelectedQuestion(index)"
                            >
                                <img :src="viewBtn" alt="" class="object-contain w-5 h-auto invert">
                                Preview
                            </button>

                            <button 
                                @click="editQuestion(item.id, item.question_bank.type)"
                                class="flex gap-x-2 border rounded px-3 py-1 text-sm font-medium hover:bg-gray-100 cursor-pointer"
                            >
                                <img :src="editBtn" alt="" class="object-contain w-5 h-auto">
                                    Edit
                            </button>
                        </div>
                    </div>


                    <div class="p-3">
                        <div class="text-2xl py-2">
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
                                    class="flex gap-x-2 text-lg"
                                    v-for="(choice, cIndex) in item.question_bank.quiz_choices"
                                    :key="choice.id"
                                >
                                    <span :class="choice.is_correct ? 'text-green-600' : 'text-red-600'">
                                        {{ choice.is_correct ? '✓' : '✗' }}
                                    </span>
                                    
                                    {{ choice.choice_text }}
                                </span>
                            </div>
                        </div>
                    </div>
                </div>


            </div>

        </div>


        <div v-if="openQuestionEditor">
            <QuestionEditor 
                :question_type="selectedQuestionType" 
                :quiz_id="selectedQuiz.id"
                @success-quiz-store="closeQuestionEditor"
                :isEdit="isEdit"
                :question_data="question_data"
                @closeQuestionModal="closeQuestionEditor"
            />
        </div>


        <div v-if="isQuestionPreview">
            <PreviewQuestion 
                :questions="questions"
                @close-question-preview="() =>{ question_index = 0; isQuestionPreview = false;} "
                :question-index="question_index"
            />
        </div>


        <div v-if="isAssignQuiz">
            <AssignForm 
                :quiz_id="selectedQuiz.id" 
                :sections="session_assignSections"
                @closeAssignForm="() => isAssignQuiz = false"
            />
        </div>


    </TeacherLayout>
</template>

<script setup>

    import { onBeforeUnmount, onMounted, ref, watch } from 'vue';
    import TeacherLayout from '../../../Layouts/TeacherLayout.vue';
    import QuestionEditor from '../../../Components/Forms/QuestionEditor.vue';
    import PreviewQuestion from '../../../Components/container/PreviewQuestion.vue';
    import AssignForm from '../../../Components/Forms/AssignForm.vue';
    import { route } from 'ziggy-js';
    import { router } from '@inertiajs/vue3';
    import Swal from 'sweetalert2';
    import axios from 'axios';

    const deleteBtn = '/icons/deleteBtn.png';
    const duplicateBtn = '/icons/duplicateBtn.png';
    const editBtn = '/icons/editBtn.png';
    const moreBtn = '/icons/moreBtn.svg';
    const archiveBtn = '/icons/archiveBtn.png';

    const viewBtn = '/icons/viewBtn.png';
    const startBtn = '/icons/startBtn.svg';
    const assignBtn = '/icons/assignBtn.png';

    const backBtn = '/icons/backBtn.png';

    const tabName = "Quizzes"

    const props = defineProps({
        username: String,
        profile_pic: String,
        selectedQuiz: [Array, Object],
        isOwnQuiz: Boolean
    });





    const openQuestionEditor = ref(false);
    const selectedQuestionType = ref('');

    const isEdit = ref(false);

    const closeQuestionEditor = () => {
        isEdit.value = false;
        openQuestionEditor.value = false;
    }



    const question_data = ref(null);
    const editQuestion = async (id, type) => {

        try {
            const response = await axios.get(route('quiz.question.edit', id));
            question_data.value = response.data;

            if(question_data.value){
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
    const question_index = ref(null);

    const openQuestionPreview = async () =>{
        try {
            const response = await axios.get(route('quiz.getQuestions', selectedQuiz.value.id));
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


    
    const previewSelectedQuestion = (index) => {
        console.log("Question Index: ", index);
        question_index.value = index;
        
        openQuestionPreview();
    }


    const quizAction = async (action) => {

        try {

            if (!selectedQuiz.value?.id) {
                alert("no quiz selected");
                return;
            }

            if(action === 'edit'){
                router.get(route('quiz.edit', selectedQuiz.value.id));
            }else if(action === 'duplicate'){

                router.post(route('quiz.duplicate', selectedQuiz.value.id), {}, {
                    onSuccess: () => {
                        console.log("Quiz Duplicated successfully");
                    },
                    onError: () => {
                        console.log("Error duplicating the quiz")
                    }
                });

            }else if(action === 'archive'){
                const result = await Swal.fire({
                    title: 'Are you sure?',
                    text: "This quiz will be archived.",
                    icon: 'warning',
                    showCancelButton: true,
                    confirmButtonColor: '#ef4444', 
                    cancelButtonColor: '#6b7280',  
                    confirmButtonText: 'Archive',
                    cancelButtonText: 'Cancel',
                });

                
                if (!result.isConfirmed){
                    return;
                } 

                router.put(route('quiz.archive', selectedQuiz.value.id), {}, {
                    onSuccess: () => {
                        Swal.fire({
                            icon: 'success',
                            title: 'Quiz archived successfully!',
                            toast: true,
                            position: 'top-end',
                            timer: 1500,
                            showConfirmButton: false,
                        });

                        router.visit(route('teacher.quizzes'));
                    },
                    onError: () => {
                        Swal.fire({
                            icon: 'error',
                            title: 'Failed to archive quiz!',
                            text: 'Please try again later.',
                        });
                    }
                });
            }else if(action === 'delete'){

                const result = await Swal.fire({
                    title: 'Are you sure?',
                    text: "This quiz and its question will be deleted permanently.",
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

                

                router.delete(route('quiz.destroy', selectedQuiz.value.id), {
                    onSuccess: () => {

                        Swal.fire({
                            icon: 'success',
                            title: 'Quiz deleted successfully!',
                            toast: true,
                            position: 'top-end',
                            timer: 1500,
                            showConfirmButton: false,
                        });

                        router.visit(route('teacher.quizzes'));
                    },
                    onError: (errors) => {
                        Swal.fire({
                            icon: 'error',
                            title: 'Error deleting quiz!',
                            text: 'Please try again later.',
                        });
                    }
                });
                   

            }
        } catch (error) {
            console.log("error performing quiz action: ", error);
        }
    }


    const isAssignQuiz = ref(false);
    const session_assignSections = ref(null);
    const showAssignQuizForm = async () => {
        try {
            const response = await axios.get(route('admin.getSection',selectedQuiz.value.grade_level_id));

            if (response.data) {
                session_assignSections.value = response.data;
                isAssignQuiz.value = true;
            } else {
                alert("failed to get the sections");
            }
        } catch (error) {
            console.error('Error getting reusable quizzes: ', error);
        }
    }




    const isDropdownOpen = ref(false);
    const dropdownRef = ref(null);

    const toggleDropdown = () =>{
        isDropdownOpen.value = !isDropdownOpen.value;
    }

    

    const handleClickOutside = (event) => {
        // Close dropdown if click is outside the dropdown element
        if (dropdownRef.value && !dropdownRef.value.contains(event.target)) {
            isDropdownOpen.value = false;
        }
    };


    const goToQuizList = () => {
        if(selectedQuiz.value){
            router.get(route('teacher.quizzes'));
        }
        
    }

    const selectedQuiz = ref(props.selectedQuiz);

    watch(() => props.selectedQuiz, (newVal) => {
        selectedQuiz.value = newVal;
    }, { deep: true });



    // const selectedQuiz = ref(null);


    onMounted(()=>{

        window.bgm.muted = true;

        // document.addEventListener('click', handleClickOutside);
        // if(props.selectedQuiz){
        //     console.log('Selected Quiz: ', props.selectedQuiz);
        //     selectedQuiz.value = props.selectedQuiz;
        // }

        console.log(props.username);
    });

    onBeforeUnmount(() => {
        document.removeEventListener('click', handleClickOutside);
    });


    const timeFormatted = (time) => {
        const seconds = time || 0; 
        const minutes = Math.floor(seconds / 60);
        const remainingSeconds = seconds % 60;

        if (minutes === 0) {
            return `${remainingSeconds} sec`;
        }

        if (remainingSeconds === 0) {
            return `${minutes} min${minutes > 1 ? 's' : ''}`;
        }

        return `${minutes} min${minutes > 1 ? 's' : ''} ${remainingSeconds} sec`;
    };


</script>

