<template>
    <TeacherLayout :username="props.username" :profile_pic="props.profile_pic" :tab-name="tabName">


        <div class="p-5" v-if="!isQuizSession">

            <div class="w-full flex justify-between items-center">

                <div class="flex gap-x-2">
                    <button 
                        class="rounded-2xl shadow-md bg-white font-extrabold lg:text-[28px] px-5 py-2 cursor-pointer" style="color: #009B50;"
                        @click="() => { quiz_library = 'my_library'; switchTab('all') }"
                        :class="quiz_library === 'my_library' ? 'opacity-100' : 'opacity-50'"
                    >
                        My Quizzes
                    </button>

                    <button 
                        class="rounded-2xl shadow-md bg-white font-extrabold lg:text-[28px] px-5 py-2 cursor-pointer" style="color: #009B50;"
                        @click="() => { quiz_library = 'public_library'; switchTab('all') }"
                        :class="quiz_library === 'public_library' ? 'opacity-100' : 'opacity-50'"
                    >
                        Shared Quizzes
                    </button>
                    
                </div>
                
                <div class="flex gap-x-5 items-center">
                    <button 
                        class="border rounded-lg font-bold px-5 py-2 bg-white flex gap-x-3 items-center cursor-pointer bg-transparent"
                        @click="viewQuizSessions('all')"
                    >
                        <img :src="sessionBtn" alt="" class="object-contain w- h-auto invert">
                        Sessions
                    </button>

                    <button 
                        class="border rounded-lg text-white font-bold px-5 py-2 flex gap-x-3 items-center cursor-pointer" style="background-color: #005C9B;"
                        @click="addNewQuiz"
                    >
                        <img :src="addQuizBtn" alt="" class="object-contain w-7 h-auto">
                        Add New Quiz
                    </button>
                </div>
                
            </div>


            <div class="w-full flex justify-between items-center py-5">

                <div class="flex gap-x-8 items-center bg-white rounded-xl p-3 shadow-md" v-if="quiz_library === 'my_library'">
                    <button
                        class="font-bold px-5 py-2 rounded-md cursor-pointer"
                        :style="{ background: activeTab === 'all' ? '#D9D9D9' : '#FFFFFF' }"
                        @click="switchTab('all')"
                    >
                    All
                    </button>

                    <button
                        class="font-bold px-5 py-2 rounded-md cursor-pointer"
                        :style="{ background: activeTab === 'published' ? '#D9D9D9' : '#FFFFFF' }"
                        @click="switchTab('published')"
                    >
                    Published
                    </button>

                    <button
                        class="font-bold px-5 py-2 rounded-md cursor-pointer"
                        :style="{ background: activeTab === 'draft' ? '#D9D9D9' : '#FFFFFF' }"
                        @click="switchTab('draft')"
                    >
                    Drafts
                    </button>

                    <button
                        class="font-bold px-5 py-2 rounded-md cursor-pointer"
                        :style="{ background: activeTab === 'archive' ? '#D9D9D9' : '#FFFFFF' }"
                        @click="switchTab('archive')"
                    >
                    Archive
                    </button>
                    
                </div>


                <div class="flex gap-x-8 items-center bg-white rounded-xl p-3 shadow-md" v-else>
                    <button
                        class="font-bold px-5 py-2 rounded-md cursor-pointer"
                        :style="{ background: activeTab === 'all' ? '#D9D9D9' : '#FFFFFF' }"
                        @click="switchTab('all')"
                    >
                    All
                    </button>

                    <button
                        class="font-bold px-5 py-2 rounded-md cursor-pointer"
                        :style="{ background: activeTab === 'published' ? '#D9D9D9' : '#FFFFFF' }"
                        @click="switchTab(1)"
                    >
                    Grade 1
                    </button>

                    <button
                        class="font-bold px-5 py-2 rounded-md cursor-pointer"
                        :style="{ background: activeTab === 'public' ? '#D9D9D9' : '#FFFFFF' }"
                        @click="switchTab(2)"
                    >
                    Grade 2
                    </button>

                    <button
                        class="font-bold px-5 py-2 rounded-md cursor-pointer"
                        :style="{ background: activeTab === 'draft' ? '#D9D9D9' : '#FFFFFF' }"
                        @click="switchTab(3)"
                    >
                    Grade 3
                    </button>
                    
                </div>


                <div class="flex flex-1 justify-end">
                    <div class="w-[80%]">
                        <input 
                            type="text" 
                            class="border border-black rounded-md w-full bg-white py-3 text-center font-extrabold" 
                            v-model="searchInput"
                            @input="handleSearchInput"
                            :style="{color: '#707070'}"
                            placeholder="Search..."
                        >
                    </div>
                </div>

            </div>

            <div class="py-5 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10" v-if="currentQuizzes && currentQuizzes.length > 0">

                <div 
                    class="bg-green-50 border-2 border-green-600 rounded-xl shadow relative"
                    v-for="quiz in currentQuizzes"
                    :key="quiz.id"
                >
                    <!-- Status badge -->
                    <div 
                        class="absolute top-2 right-2 bg-[#E0DD94] text-[#949556] text-xs px-3 py-1 font-bold rounded-full"
                        v-if="quiz.status === 'draft' || quiz.status === 'archive'"
                    >
                        {{ quiz.status === 'draft' ? 'Draft' : 'Archived' }}
                    </div>

                    <!-- Quiz image -->
                    <img 
                        :src="quiz.quiz_image ? `/storage/${quiz.quiz_image}` : '/images/common/logo/quiz-cover.png'" 
                        alt="Quiz Image" 
                        class="w-full h-30 object-cover rounded-t-xl"
                    >

                    <!-- Quiz info -->
                    <div class="p-4">
                        <h3 class="font-semibold text-2xl">{{ quiz.title }}</h3>
                        <p class="text-md">Total Questions: {{ quiz.quiz_questions_count }}</p>
                        <p class="text-md">Visibility: {{ quiz.visibility }}</p>
                    </div>

                    <!-- Action buttons -->
                    <div class="flex w-full gap-x-2 p-2">
                        <button 
                            class="flex-1 border rounded-lg text-white font-bold py-2 cursor-pointer transition-all hover:opacity-90" 
                            style="background-color: #005C9B;"
                            @click="quiz.status === 'archive'? unArchive(quiz.id) : viewQuiz(quiz.id)"
                        >
                        {{ quiz.status === 'archive' ? 'Publish' : 'View' }}
                        </button>

                        <button 
                            class="flex-1 text-white px-3 py-1 rounded-lg text-sm cursor-pointer"
                            :class="{
                                'bg-amber-500': quiz.status === 'draft',
                                'bg-emerald-600': quiz.status === 'published',
                                'bg-red-500': quiz.status === 'archive'
                            }"
                            @click="quizAction(quiz.id,quiz.status)"
                            >
                            {{ quiz.status === 'draft' ? 'Edit' : quiz.status === 'published' ? 'Archive' : 'Delete' }}
                        </button>
                    </div>
                </div>


            </div>

            <div class="w-full h-full flex justify-center items-center" v-else>
                <span class="text-[28px] font-bold">No Quiz Found</span>
            </div>
           
        </div>


        <div class="p-5" v-if="isQuizSession">
            <QuizSessionList 
                :quiz_sessions="quizSessions"
                @close-session-list="isQuizSession = false"
            />
        </div>
        

        <div v-if="isLoading">
            <LoadingContainer2 :isImporting="false"/>
        </div>

    </TeacherLayout>
</template>

<script setup>
    import { defineProps,onMounted,ref, watch } from 'vue';
    import { router } from '@inertiajs/vue3';
    import { route } from 'ziggy-js';
    import TeacherLayout from '../../Layouts/TeacherLayout.vue';
    import QuizSessionList from '../../Components/container/QuizSessionList.vue';
    import LoadingContainer2 from '../../Components/container/LoadingContainer2.vue';
    import axios from 'axios';
    import Swal from 'sweetalert2';



    const tabName = "Quizzes"

    const props = defineProps({
        username: String,
        profile_pic: String,
        quizzes: [Array, Object],
        isQuizSession: Boolean
    });


    const addQuizBtn = '/icons/addQuiz-icon.svg';
    const sessionBtn = '/icons/session-icon.png';

    const currentQuizzes = ref(null);

    const addNewQuiz = () => {
        router.post(route('quiz.store'));
    }

    

    const viewQuiz = (quiz_id) => {
        try {
            router.get(route('quiz.view', quiz_id));
        } catch (error) {
            console.log("error getting quizzes in teacher.quizzes");
        }
        
    }

    const quizSessions = ref(null);
    const isQuizSession = ref(false);
    const isLoading = ref(false);
    const viewQuizSessions = async (status) => {
        
        isLoading.value = true;
        

        try {
            const response = await axios.get(route('quiz_session.getQuizSession'), {
                params: { 
                   status: status
                }
            });

            quizSessions.value = response.data;

            console.log("quizSessions: ", quizSessions.value);

        } catch (error) {
            console.error('fetch error:', error)
        } finally {
            setTimeout(()=>{
                isLoading.value = false;
                isQuizSession.value = true;
            }, 1000);

        }
    }



    const quizAction = async (quiz_id,status) => {

        try {
            if(status === 'draft'){
                router.get(route('quiz.edit', quiz_id));
            }else if(status === 'published'){
                router.put(route('quiz.archive', quiz_id), {
                    onSuccess: () => {
                        Swal.fire({
                            icon: 'success',
                            title: 'Quiz archived successfully!',
                            toast: true,
                            position: 'top-end',
                            timer: 1500,
                            showConfirmButton: false,
                        });
                    },
                    onError: (errors) => {
                        Swal.fire({
                            icon: 'error',
                            title: 'Error archiving quiz!',
                            text: 'Please try again later.',
                        });
                    }
                });

            }else{
                const result = await Swal.fire({
                    title: 'Are you sure?',
                    text: "This quiz and it's question will be deleted permanently.",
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

                

                router.delete(route('quiz.destroy', quiz_id), {
                    onSuccess: () => {
                        Swal.fire({
                            icon: 'success',
                            title: 'Quiz deleted successfully!',
                            toast: true,
                            position: 'top-end',
                            timer: 1500,
                            showConfirmButton: false,
                        });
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

    const unArchive = (quiz_id) => {
        router.put(route('quiz.unarchive', quiz_id), {
            onSuccess: () => {
                Swal.fire({
                    icon: 'success',
                    title: 'Quiz unarchived successfully!',
                    toast: true,
                    position: 'top-end',
                    timer: 1500,
                    showConfirmButton: false,
                });
            },
            onError: (errors) => {
                Swal.fire({
                    icon: 'error',
                    title: 'Error unarchiving quiz!',
                    text: 'Please try again later.',
                });
            }
        });
    }



    const activeTab = ref('all');
    const quiz_library = ref('my_library');


    async function switchTab(tab){
        activeTab.value = tab;

        try {
            router.get(route('teacher.quizzes'), { 
                library: quiz_library.value,
                category: tab 
            }, { preserveScroll: true, preserveState: true });
        } catch (error) {
            console.log("error getting quizzes in teacher.quizzes");
        }
    }


    const searchInput = ref('');
    const searchQuizzes = async () => {

        console.log("click search");
        if (!searchInput.value.trim()) {
            // Reset to all quizzes
            currentQuizzes.value = props.quizzes ?? [];
            return;
        }
        
        
        try {

            const routeName = quiz_library.value === 'public_library' ? 'quiz.searchPublicQuizzes' : 'quiz.searchMyQuizzes';

            const response = await axios.get(route(routeName), {
                params: { keyword: searchInput.value }
            });

            
            currentQuizzes.value = response.data;
            
            console.log("currentQuizzes: ", currentQuizzes.value);

        } catch (error) {
            console.error('Search error:', error)
        }
    }

    const searchTimeout = ref(null);
    const handleSearchInput = () => {
        clearTimeout(searchTimeout.value)
        searchTimeout.value = setTimeout(() => {
            searchQuizzes()
        }, 500) // waits 500ms after last keystroke
    }

    watch(() => props.quizzes, (newQuiz) => {
        currentQuizzes.value = newQuiz;
    });

    onMounted(() => {
        window.bgm.muted = true;
        if(props.quizzes){
            currentQuizzes.value = props.quizzes;
            console.log("Quizzes: ", currentQuizzes.value);
        }

        if(props.isQuizSession){
            viewQuizSessions('all');
        }
    });



</script>