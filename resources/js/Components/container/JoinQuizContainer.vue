<template>

    <div 
        class="fixed inset-0 bg-[rgba(0,0,0,0.5)] z-50 flex flex-col gap-y-3 overflow-hidden items-center pt-5 lg:pt-20  pb-5 justify-center lg:py-10" 
    >   

        <div class="w-full max-w-[450px] lg:max-w-[800px] mx-auto p-5 relative">

            <img :src="quizDataContainer" alt="Quiz data container" class="object-contain w-full h-auto">

            <div class="absolute top-0 right-[-0.5rem]">
                <button class="cursor-pointer" @click="()=> emit('closeJoinContainer')">
                    <img :src="crossBtn" alt="Cross Button" class="object-contain w-[40px] lg:w-[60px] h-auto transition-transform duration-200 hover:scale-110">
                </button>
            </div>

            <div class="absolute top-[40px] lg:top-[55px] left-0 right-0 flex items-start justify-center">
                <div class="w-full flex flex-col gap-y-3 lg:gap-y-5">

                    <div class="w-full">
                        <div 
                            v-if="props.unfinshed_quiz" 
                            class="w-full flex justify-center"
                        >
                            <div class="bg-white border shadow-md rounded-lg p-4 w-[90%] sm:w-[80%] md:w-[70%] flex flex-col sm:flex-row items-center gap-4">

                                <!-- Left side: Notification + Text -->
                                <div class="flex flex-col items-start gap-2 flex-1">

                                    <!-- Notification Label -->
                                    <div class="bg-yellow-500 text-white font-semibold text-sm px-3 py-1 rounded-md shadow-sm">
                                        You have an unfinished quiz!
                                    </div>

                                    <!-- Quiz Title -->
                                    <h3 class="font-bold text-lg text-gray-800">
                                        {{ props.unfinshed_quiz.title }}
                                    </h3>

                                    <!-- Progress -->
                                    <p class="font-medium text-sm text-gray-700">
                                        Progress: 
                                        <span class="text-green-600 font-bold">
                                            {{ props.unfinshed_quiz.answered_count }}
                                        </span> 
                                        / 
                                        <span class="text-gray-800 font-bold">
                                            {{ props.unfinshed_quiz.total_questions }}
                                        </span>
                                    </p>

                                </div>

                                <!-- Right side: Resume Button -->
                                <div class="flex justify-center items-center">
                                    <button 
                                        type="button"
                                        @click="resumeQuiz(props.unfinshed_quiz.quiz_session_id)"
                                        class="cursor-pointer transition-transform duration-200 hover:scale-105"
                                    >
                                        <img 
                                            :src="resumeQuizBtn" 
                                            alt="Resume Quiz" 
                                            class="object-contain w-[65px] lg:w-[100px]"
                                        >
                                    </button>
                                </div>

                            </div>
                        </div>


                        <div class="w-full flex flex-col gap-y-2 lg:gap-y-3 justify-center items-center" v-else>
                            <input 
                                type="text" 
                                v-model="joinCode"
                                @keyup.enter="handleJoinQuiz"
                                class="w-[50%] bg-[#D9D9D9] text-[#542807] py-1 lg:py-3 px-3 outline-none font-bold text-lg text-center rounded-full"
                                placeholder="Enter Join code..."
                            >

                            <button 
                                type="button"
                                @click="handleJoinQuiz"
                                class="cursor-pointer transition-transform duration-200 hover:scale-110"
                            >
                            <img :src="joinBtn" alt="Join Button" class="object-contain w-[70px] lg:w-[100px] h-auto">
                            </button>
                        </div>

                        


                        
                    </div>

                    <div class="flex items-center w-full px-10 lg:px-15">
                        <div class="flex-grow border-t-4 border-amber-800"></div>
                        <h2 class="px-4 text-amber-900 font-bold text-md lg:text-2xl">Assessment History</h2>
                        <div class="flex-grow border-t-4 border-amber-800"></div>
                    </div>


                   
                    <div class="flex gap-x-2 lg:gap-x-3 px-15  items-center">
                        <span class="text-amber-900 font-bold text-xs lg:text-lg">Filter by date: </span>
                        <input 
                            type="date" 
                            v-model="filterDate"
                            @change="filterHistory"
                            class="border px-2 lg:px-3 lg:py-1 rounded-lg font-bold" 
                            style="background-color: #D9D9D9; color: #542807;"
                        >
                    </div>

                       
                
                    


                    <div class="w-full flex justify-center">

                        <div class="w-[85%] max-h-60 md:max-h-[110px] lg:max-h-[250px] overflow-y-auto rounded-md">



                            <table class="w-full text-center">
                                <thead class="sticky top-0 z-10 text-white font-bold text-xs lg:text-xl rounded-lg" style="background-color: #E86E00;">
                                    <tr>
                                        <th class="px-4 lg:px-10 lg:py-2">Title</th>
                                        <th class="px-4 lg:px-10 lg:py-2">Attempt</th>
                                        <th class="px-4 lg:px-10 lg:py-2">Score</th>
                                        <th class="px-4 lg:px-10 lg:py-2">Status</th>
                                    </tr>
                                </thead>

                                <tbody>

                                    <tr v-if="!localQuizHistory || localQuizHistory.length === 0">
                                        <td 
                                            colspan="4" 
                                            class="px-3 lg:px-5 py-6 text-center text-gray-500 font-extrabold text-lg lg:text-2xl"
                                        >
                                            No record found
                                        </td>
                                    </tr>


                                    <tr v-for="quiz in localQuizHistory" v-else>
                                        <td class="px-3 lg:px-5 py-2 text-sm lg:text-lg">{{ quiz.quiz_title }}</td>
                                        <td class="px-3 lg:px-5 py-2 text-sm lg:text-lg">Attempt #{{ quiz.attempt_number }}</td>
                                        <td class="px-3 lg:px-5 py-2 text-sm lg:text-lg">{{ quiz.score_display }}</td>
                                        <td class="px-3 lg:px-5 py-2 text-sm lg:text-lg">{{ quiz.status }}</td>
                                    </tr>
                                </tbody>
                            </table>
                        </div>
                        
                    </div>


                </div>
            </div>


            <div class="absolute bottom-0 right-[-4rem]">
                <img :src="joseph" alt="" class="object-contain w-[120px] md:w-[100px] lg:w-[150px] h-auto">
            </div>

        </div>

    </div>
    

</template>

<script setup>
    import axios from 'axios';
    import { ref,defineProps, onMounted, defineEmits, watch } from 'vue';
    import { route } from 'ziggy-js';
    import { router } from '@inertiajs/vue3';
    import Swal from 'sweetalert2';



    const quizDataContainer = '/images/common/container/quizData-container.png';
    const crossBtn = '/images/common/buttons/crossBtn.png';
    const joinBtn = '/images/common/buttons/joinBtn.png';
    const joseph = '/assets/npc/joseph.png';

    const resumeQuizBtn = '/images/common/buttons/resumeQuizBtn.png';


    const props = defineProps({
        quiz_history: {
            type: Array,
            default: () => []
        },
        unfinshed_quiz: {
            type: Object,
            default: () => {}
        }
    });

    const emit = defineEmits(['closeJoinContainer']);



    const joinCode = ref(null);

    // When student enters code
    async function handleJoinQuiz() {

        if(!joinCode.value){
            Swal.fire({
                title: 'Please enter a join code',
                text: 'Get join code first to join quiz.',
                icon: 'error',
                confirmButtonText: 'OK'
            });
        }

        try {
            // Step 1: Verify the join code, time, status and attempt
            const response  = await axios.post(route('quiz_session.verifyCode'), {
                joinCode: joinCode.value
            });

            if (response.data.session_id) {

                await Swal.fire({
                    title: 'Joining Quiz...',
                    text: 'Redirecting to your quiz, please wait.',
                    icon: 'success',
                    showConfirmButton: false, 
                    timer: 2000,              
                    didOpen: () => {
                        Swal.showLoading();   // show spinner
                    }
                });

                // redirect after delay
                router.visit(route('quiz_session.play', { session_id: response.data.session_id }));
            }
            
        } catch (err) {

            console.log("error: ", err);

            const message =
                err.response?.data?.error ||
                err.response?.data?.message ||
                'Failed to join quiz. Please try again.';

            // Step 4: Show SweetAlert error popup
            Swal.fire({
                title: 'Cannot Join Quiz',
                text: message,
                icon: 'error',
                confirmButtonText: 'OK'
            });
        }
    }

  
    const resumeQuiz = async (sessionId) => {
        try {
            if(sessionId){
                router.visit(route('quiz_session.play'), {
                    method: 'get',
                    data: { session_id: sessionId }
                });
            }

        } catch (err) {
            console.log("error resuming quiz: ", err);
        }
    }

    const filterDate = ref("");
    const filterHistory = async () => {
        try {
            const response = await axios.get(route('quiz_session.getRecordHistory'), {
                params: {
                    start_date: filterDate.value
                }
            });

            if(response.data){
                localQuizHistory.value = response.data.history;
            }

        } catch (error) {
            console.log("error filtering history by date: ", error)
        }
    }



    const localQuizHistory = ref([]);
    watch(() => props.quiz_history, (val) => {

        localQuizHistory.value = val;

    }, { immediate: true });



    
    onMounted(()=>{

        console.log("Props quiz history:", props.quiz_history);
        console.log("unfinished quiz: ", props.unfinshed_quiz);
        
    });




</script>