<template>
    <TeacherLayout :username="props.username" :profile_pic="props.profile_pic" :tab-name="tabName">


        <button 
            class="absolute top-[12%] px-5 cursor-pointer"
            @click="goToQuizSessionList"
            type="button"
        >
            <img :src="backBtn" alt="" class="object-contain w-10 h-auto invert">
        </button>

        <div class="p-10">

            <div class="w-full flex justify-center" v-if="quiz_sessionInfo">
                <div class="w-[70%] border rounded-lg shadow-sm bg-white">
                    <!-- Header -->
                    <div class="flex justify-between items-center border-b px-8 py-6">
                        <div class="flex gap-x-3 items-center">
                            <h2 class="text-3xl font-bold text-gray-800">{{ quiz_sessionInfo.quiz.title}}</h2>

                            <span 
                                class="border px-4 py-1.5 rounded-lg text-base font-medium bg-green-50 text-green-700"
                            >
                                {{ quiz_sessionInfo.status === 'active' ? 'Running' : 'Ended'}}
                            </span>
                        </div>

                        <button
                            class="px-4 py-2 bg-red-500 hover:bg-red-600 text-white text-lg font-semibold rounded-xl shadow-sm transition cursor-pointer"
                            v-if="quiz_sessionInfo.status !== 'ended'"
                            :disabled="isEnding"
                            @click="endQuiz"
                        >
                            {{isEnding ? 'Ending...' : 'End Session'}}
                        </button>
                    </div>

                    <!-- Content -->
                    <div class="p-8 grid grid-cols-1 md:grid-cols-2 gap-10">
                        <!-- Left: Quiz Info -->
                        <div class="space-y-6">
                            <div>
                                <span class="text-gray-600 text-md font-medium">Started</span>
                                <p class="text-gray-900 text-lg font-semibold mt-1">{{ formatDateTime(quiz_sessionInfo.start_time) }}</p>
                            </div>

                            <div class="flex justify-between items-center">
                                <div>
                                    <span class="text-gray-600 text-md font-medium">Deadline</span>
                                    <p class="text-gray-900 text-lg font-semibold mt-1" v-if="quiz_sessionInfo.end_time">{{ formatDateTime(quiz_sessionInfo.end_time)}}</p>
                                    <p class="text-gray-900 text-lg font-semibold mt-1" v-else>{{ 'No Deadline' }}</p>
                                </div>

                                <button
                                    v-if="quiz_sessionInfo.status === 'active'"
                                    @click="() => isEditDeadLine = true"
                                    class="flex items-center gap-x-2 border rounded-lg px-4 py-1 text-base font-medium hover:bg-gray-100 transition cursor-pointer"
                                >
                                    <img :src="editBtn" alt="" class="object-contain w-5 h-auto" />
                                    Edit
                                </button>
                            </div>
                        </div>

                        <!-- Right: Join Using Link -->
                        <div class="border-l pl-8 space-y-5">
                           <div>
                                <span class="text-gray-600 text-lg font-medium">Join Code</span>
                                <div class="flex items-center gap-4 mt-2">
                                    <span class="text-3xl font-extrabold tracking-widest text-gray-900">
                                        {{ quiz_sessionInfo.join_code }}
                                    </span>
                                    <button
                                        @click="copyJoinCode"
                                        class="border px-4 py-2 rounded-lg text-base text-gray-700 font-medium hover:bg-gray-100 transition"
                                    >
                                        Copy
                                    </button>
                                </div>
                            </div>

                            <div>
                                <span class="text-gray-600 text-lg font-medium">Assigned: </span>
                                <div class="flex items-center gap-4 mt-2">
                                    <span class="text-2xl font-bold tracking-widest text-gray-900">
                                        {{ props.gradeSectionName }}
                                    </span>
                                </div>
                            </div>

                           <div class="flex items-center pt-2">
                              <span></span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>


            <div class="w-full grid grid-cols-1 sm:grid-cols-2 md:grid-cols-[repeat(auto-fit,minmax(250px,1fr))] gap-6 my-15 justify-items-center">

                <div class="border rounded-xl shadow-sm bg-white flex items-center p-5 w-full max-w-xs sm:max-w-sm lg:max-w-md">
                    <div class="flex items-center justify-center bg-gray-100 rounded-lg p-3 mr-4">
                        <img :src="totalStudent_icon" alt="" class="object-contain w-15 h-auto invert" />
                    </div>
                    <div>
                        <div class="flex items-center gap-x-1">
                            <span class="text-gray-600 font-medium text-xl">Students Joined</span>
                            <i class="fas fa-info-circle text-gray-400 text-xs cursor-pointer"></i>
                        </div>
                        <p class="text-3xl font-bold text-gray-900 mt-1">
                            {{ total_participant ?? 0 }}
                        </p>
                    </div>
                </div>

                <div 
                    class="border rounded-xl shadow-sm bg-white flex items-center p-5 w-full max-w-xs sm:max-w-sm lg:max-w-md" 
                    v-if="quiz_sessionInfo && quiz_sessionInfo.status !== 'ended'"
                >
                    <div class="flex items-center justify-center bg-gray-100 rounded-lg p-3 mr-4">
                        <img :src="completedStudent_icon" alt="" class="object-contain w-15 h-auto invert" />
                    </div>
                    <div>
                        <div class="flex items-center gap-x-1">
                            <span class="text-gray-600 font-medium text-xl">Students Completed</span>
                            <i class="fas fa-info-circle text-gray-400 text-xs cursor-pointer"></i>
                        </div>
                        <p class="text-3xl font-bold text-gray-900 mt-1">
                            {{ participant_completed ?? 0 }}
                        </p>
                    </div>
                </div>

                <div class="border rounded-xl shadow-sm bg-white flex items-center p-5 w-full max-w-xs sm:max-w-sm lg:max-w-md">
                    <div class="flex items-center justify-center bg-gray-100 rounded-lg p-3 mr-4">
                        <img :src="question_icon" alt="" class="object-contain w-15 h-auto invert" />
                    </div>
                    <div>
                        <div class="flex items-center gap-x-1">
                            <span class="text-gray-600 font-medium text-xl">Questions</span>
                            <i class="fas fa-info-circle text-gray-400 text-xs cursor-pointer"></i>
                        </div>
                        <p class="text-3xl font-bold text-gray-900 mt-1">{{ props.questionCount ?? 0 }}</p>
                    </div>
                </div>

                <div 
                    class="border rounded-xl shadow-sm bg-white flex items-center p-5 w-full max-w-xs sm:max-w-sm lg:max-w-md"
                    v-if="quiz_sessionInfo && quiz_sessionInfo.status === 'ended'"
                >
                    <div class="flex items-center justify-center bg-gray-100 rounded-lg p-3 mr-4">
                        <img :src="averageScore_icon" alt="" class="object-contain w-15 h-auto invert" />
                    </div>
                    <div>
                        <div class="flex items-center gap-x-1">
                            <span class="text-gray-600 font-medium text-xl">Average Score</span>
                            <i class="fas fa-info-circle text-gray-400 text-xs cursor-pointer"></i>
                        </div>
                        <p class="text-3xl font-bold text-gray-900 mt-1">
                            {{ averageScore ?? 0 }}
                        </p>
                    </div>
                </div>

                <div 
                    class="border rounded-xl shadow-sm bg-white flex items-center p-5 w-full max-w-xs sm:max-w-sm lg:max-w-md"
                    v-if="quiz_sessionInfo && quiz_sessionInfo.status === 'ended'"
                >
                    <div class="flex items-center justify-center bg-gray-100 rounded-lg p-3 mr-4">
                        <img :src="highestScore_icon" alt="" class="object-contain w-15 h-auto invert" />
                    </div>
                    <div>
                        <div class="flex items-center gap-x-1">
                            <span class="text-gray-600 font-medium text-xl">Highest Score</span>
                            <i class="fas fa-info-circle text-gray-400 text-xs cursor-pointer"></i>
                        </div>
                        <p class="text-3xl font-bold text-gray-900 mt-1">
                            {{ highestScore ?? 0 }}
                        </p>
                    </div>
                </div>

            </div>



            <div class="my-5">

                <span 
                    class="font-bold text-[28px] text-[#009B5A]"
                    v-if="quiz_sessionInfo && quiz_sessionInfo.status === 'ended'"
                >
                    Quiz Results
                </span>

                <div class="overflow-hidden border border-gray-300 rounded-xl shadow-xl mt-3">
                    <table class="w-full text-sm text-center border-collapse">
                        <thead style="background-color: #009B50;" class="text-white font-bold text-md lg:text-xl">
                            <tr>
                                <th class="px-4 py-2 hidden sm:table-cell" v-if="quiz_sessionInfo && quiz_sessionInfo.status === 'ended'">#</th>
                                <th class="px-4 py-2">Student Name</th>
                                <th class="px-4 py-2">Score</th>
                                <th class="px-4 py-2">Status</th>
                                <th class="px-4 py-2">Started At</th>
                                <th class="px-4 py-2">Completed At</th>
                                <th
                                    class="px-4 py-2"
                                    v-if="quiz_sessionInfo && (quiz_sessionInfo.max_attempt > 1 || quiz_sessionInfo.max_attempt === 0)"
                                >
                                    Action
                                </th>

                            </tr>
                        </thead>
                        <tbody class="bg-white">
                            <tr v-if="participants && participants.length === 0">
                                <td class="px-4 py-4 text-gray-500 text-lg" colspan="6">
                                    No Students joined yet
                                </td>
                            </tr>

                            <tr v-for="(participant, index) in sortedParticipants" :key="participant.id">
                                
                                <td class="px-4 py-2 text-sm lg:text-lg text-gray-800 hidden sm:table-cell" v-if="quiz_sessionInfo.status === 'ended'">
                                    {{ index + 1 }}
                                </td>

                                <td class="px-4 py-2 text-sm lg:text-lg text-gray-800 hidden sm:table-cell">
                                    {{ participant.student.firstName }} {{ participant.student.lastName }}
                                </td>
                               <td class="px-4 py-2 text-sm lg:text-lg text-gray-800 hidden sm:table-cell">
                                    {{ participant.latest_attempt.completed_at 
                                        ? `${participant.latest_attempt.score} / ${props.total_points ?? '—'}` 
                                        : '— / —' }}
                                </td>
                                <td class="px-4 py-2 text-sm lg:text-lg text-gray-800 hidden sm:table-cell">
                                    {{ participant.latest_attempt.completed_at ? 'Finished' : 'In Progress' }}
                                </td>

                                <td class="px-4 py-2 text-sm lg:text-lg text-gray-800 hidden sm:table-cell">
                                    {{ formatDateTime2(participant.latest_attempt.started_at) }}
                                </td>

                                <td class="px-4 py-2 text-sm lg:text-lg text-gray-800 hidden sm:table-cell">
                                    {{ formatDateTime2(participant.latest_attempt.completed_at) }}
                                </td>

                                 <td 
                                    class="px-4 py-2 text-sm lg:text-lg text-gray-800 hidden sm:table-cell"
                                    v-if="quiz_sessionInfo && (quiz_sessionInfo.max_attempt > 1 || quiz_sessionInfo.max_attempt === 0)"
                                >
                                    <button 
                                        class="border px-3 rounded cursor-pointer bg-blue-500 text-white"
                                        @click="openAttemptsModal(participant)"

                                    >
                                        View attempts
                                    </button>
                                </td>

                                

                            </tr>
                        </tbody>
                    </table>
                </div>
               
            </div>
                      
        </div>


        <div 
            v-if="selectedParticipant"
            class="fixed inset-0 bg-[rgba(0,0,0,0.5)] z-50 flex flex-col gap-y-2 overflow-hidden items-center pt-20 pb-5 justify-center lg:py-10" 
        >   
            <div class="bg-white rounded-lg py-4 px-10 sm:max-w-md md:max-w-2xl lg:max-w-5xl relative">

                <div class="absolute top-1 right-3">   
                    <button 
                        @click="() => selectedParticipant = null"
                        class="text-2xl font-bold cursor-pointer"
                    >
                        &times;
                    </button>
                </div>

                <h2 class="text-lg font-bold mb-4">
                    Attempts for {{ selectedParticipant.student.firstName }} {{ selectedParticipant.student.lastName }}
                </h2>

                <div class="overflow-hidden border border-gray-300 rounded-xl shadow-xl">
                    <table class="w-full text-sm text-center border-collapse">
                        <thead style="background-color: #009B50;" class="text-white font-bold text-md lg:text-xl">
                            <tr>
                                <th class="px-4 py-2 hidden sm:table-cell">Attempt #</th>
                                <th class="px-4 py-2">Score</th>
                                <th class="px-4 py-2">Started At</th>
                                <th class="px-4 py-2">Completed At</th>
                            </tr>
                        </thead>
                        <tbody class="bg-white">
                            <tr  v-for="(attempt, idx) in selectedParticipant.all_attempts" :key="attempt.id">
                                <td class="px-4 py-2 text-sm lg:text-lg text-gray-800 hidden sm:table-cell">
                                    {{ idx + 1 }}
                                </td>
                               <td class="px-4 py-2 text-sm lg:text-lg text-gray-800 hidden sm:table-cell">
                                   {{ attempt.score }} / {{ props.total_points }}
                                </td>
                                <td class="px-4 py-2 text-sm lg:text-lg text-gray-800 hidden sm:table-cell">
                                    {{ formatDateTime2(attempt.started_at) }}
                                </td>

                                <td class="px-4 py-2 text-sm lg:text-lg text-gray-800 hidden sm:table-cell">
                                    {{ formatDateTime2(attempt.completed_at) }}
                                </td>
                            </tr>
                        </tbody>
                    </table>
                </div>



            </div>


        </div>




        <div 
            v-if="isEditDeadLine"
            class="fixed inset-0 bg-[rgba(0,0,0,0.5)] z-50 flex flex-col gap-y-2 overflow-hidden items-center pt-20 pb-5 justify-center lg:py-10" 
        >   

            <div class="w-[35%] bg-white rounded-lg relative">

                <div class="absolute top-1 right-3">   
                    <button 
                        @click="() => isEditDeadLine = false"
                        class="text-2xl font-bold cursor-pointer"
                    >
                        &times;
                    </button>
                </div>
                
                <div class="p-3">
                    <div class="flex flex-col gap-y-1">
                        <span class="text-gray-600 text-md font-medium" v-if="quiz_sessionInfo.end_time">Change Deadline: {{ formatDateTime(quiz_sessionInfo.end_time) }}</span>
                        <span class="text-gray-600 text-md font-medium" v-else>Change Deadline: No Deadline</span>
                        <h2 class="text-lg font-semibold">Participants can complete this assignment until:</h2>
                    </div>


                    <div class="border border-gray-500 rounded-lg p-3 bg-gray-300 shadow-md mt-5">
                        <div class="w-full flex gap-x-2">
                            <div class="w-full flex flex-col gap-y-1">
                                <span>New end date:</span>
                                <input 
                                    type="date" 
                                    v-model="end_date"
                                    class="w-full border border-gray-500 p-2 bg-white rounded-lg transition-opacity duration-200"
                                >
                            </div>

                            <div class="w-full flex flex-col gap-y-1">
                                <span>New end time:</span>
                                <input 
                                    type="time" 
                                    v-model="end_time"
                                    class="w-full border border-gray-500 p-2 bg-white rounded-lg transition-opacity duration-200"
                                >
                            </div>
                            
                            
                        </div>
                    </div>

                    
                    
                </div>
                    

                <div class="w-full flex justify-end py-2 px-2">
                    <button
                        @click="updateTime"
                        class="px-5 py-2 bg-green-600 hover:bg-red-600 text-white text-md font-semibold rounded-lg shadow-sm transition cursor-pointer"
                    >
                        Save
                    </button>
                </div>
               
                
            </div>
        </div>



    </TeacherLayout>
</template>

<script setup>
    import { onMounted,defineProps,ref, onUnmounted, computed } from 'vue';
    import TeacherLayout from '../../../Layouts/TeacherLayout.vue';
    import { router, useForm } from '@inertiajs/vue3';
    import { route } from 'ziggy-js';
    import axios from 'axios';
    import Swal from 'sweetalert2';
    
    const tabName = "Quizzes";
    const props = defineProps({
        quiz_session: Object,
        username: String,
        profile_pic: String, 
        participants: Object,
        total_points: Number,
        totalParticipant: Number,
        participantCompleted: Number,
        participantAnswering: Number,
        questionCount: Number,
        gradeSectionName: String,
        average_score: Number,
        highest_score: Number
    });


    //form for updating end time to extend or shorten
    // const form = useForm({
    //     end_time: '',
    //     end_date: ''
    // });

    
    const editBtn = '/icons/editBtn.png';
    const totalStudent_icon = '/icons/user-group.svg';
    const completedStudent_icon = '/icons/user-check.svg';
    const question_icon = '/icons/question-icon.svg';
    const averageScore_icon = '/icons/averageScore-icon.svg';
    const highestScore_icon = '/icons/highestScore-icon.svg';
    const backBtn = '/icons/backBtn.png';


    const isEditDeadLine = ref(false);

    const isEnding = ref(false);
    const averageScore = ref(null);
    const highestScore = ref(null);
    const endQuiz = async () => {

        const result = await Swal.fire({
            title: 'End Quiz Session?',
            text: "Are you sure you want to end this quiz? Students will no longer be able to answer once it's ended.",
            icon: 'warning',
            showCancelButton: true,
            confirmButtonColor: '#ef4444', // red - danger
            cancelButtonColor: '#6b7280',  // gray - cancel
            confirmButtonText: 'Yes, end it',
            cancelButtonText: 'Cancel',
            reverseButtons: true,
            focusCancel: true,
        });

        if (!result.isConfirmed){
            return;
        } 

        isEnding.value = true;

        try {
            const response = await axios.put(route('quiz_session.end', quiz_sessionInfo.value.id));

            if (response.data) {
                quiz_sessionInfo.value = response.data.quiz_session; // update your local state
                participants.value = response.data.participants;
                highestScore.value = response.data.highest_score;
                averageScore.value = response.data.average_score;
            }

            Swal.fire({
                icon: 'success',
                title: 'Success',
                text: response.data.message,
                timer: 2000,
                showConfirmButton: false
            });

        } catch (error) {
            console.error(error);

            if (error.response) {
                const message = error.response.data.message || "Something wrong when ending the quiz!";
                Swal.fire({
                    icon: 'error',
                    title: 'Oops...',
                    text: message
                });
            }
        }finally{
            isEnding.value = false;
        }
        
    }
    

    const end_date = ref('');
    const end_time = ref('');
    
    const updateTime = async () => {
        if (!quiz_sessionInfo.value) return;

        if(!end_date.value || !end_time.value){
            Swal.fire({
                icon: 'error',
                title: 'Error',
                text: 'Please fill up all the input fields!'
            });

            return;
        }

       try {
            const response = await axios.put(route('quiz_session.updateTime', quiz_sessionInfo.value.id), {
                end_date: end_date.value,
                end_time: end_time.value
            });


            if (response.data.success) {
                console.log("Successfully updated a quiz session time!");

                isEditDeadLine.value = false;

                //reset values
                end_date.value = '';
                end_time.value = '';

                console.log("Response end time: ", response.data.end_time);

                // Update local variable with returned end_time
                quiz_sessionInfo.value.end_time = new Date(
                    response.data.end_time.replace(' ', 'T')
                );





                Swal.fire({
                    icon: 'success',
                    title: 'Success',
                    text: response.data.message,
                    timer: 2000,
                    showConfirmButton: false
                });


            }
        } catch (error) {
            console.error("Error updating the quiz session time:", error);

            // Handle validation errors (422)
            if (error.response && error.response.status === 422) {
                const message = error.response.data.message || "Invalid input!";
                Swal.fire({
                    icon: 'error',
                    title: 'Oops...',
                    text: message
                });
            } else {
                // Other errors
                Swal.fire({
                    icon: 'error',
                    title: 'Error',
                    text: 'Something went wrong!'
                });
            }
        }
    };

    const selectedParticipant = ref(null);

    const openAttemptsModal = (participant) => {
        selectedParticipant.value = participant;

        console.log("Selected participant: ", selectedParticipant.value);

    };




    const fetchParticipants = async () => {

        if(!quiz_sessionInfo.value.id){
            console.log("No quizsession id to pass");
            return;
        }

        try {
            const response = await axios.get(route('quiz_session.fetchParticipants', quiz_sessionInfo.value.id));
            const data = response.data;

            if(data){

                console.log("Data fetched: ", data);

                participants.value = data.participants;
                total_participant.value = data.totalParticipant;
                participant_completed.value = data.participantCompleted;
                participant_answering.value = data.participantAnswering;
                quiz_sessionInfo.value = data.quiz_session;


                if (quiz_sessionInfo.value.status === 'ended') {
                    console.log("Session ended. Stopping fetch interval...");
                    clearInterval(interval);
                    interval = null;
                }
            }


        } catch (error) {
            console.log("Error fetching participants: ", error);
        }
    }


    const copied = ref(false);

    // Function to copy join code
    const copyJoinCode = async () => {
        try {
            await navigator.clipboard.writeText(quiz_sessionInfo.value.join_code);
            Swal.fire({
                toast: true,
                position: 'top-end',
                icon: 'success',
                title: 'Join code copied!',
                showConfirmButton: false,
                timer: 2000,
                timerProgressBar: true,
            });
        } catch (err) {
            console.error("Failed to copy join code:", err);
            
            Swal.fire({
                toast: true,
                position: 'top-end',
                icon: 'error',
                title: 'Failed to copy!',
                showConfirmButton: false,
                timer: 2000,
                timerProgressBar: true,
            });
        }
    };


    const goToQuizSessionList = () => {
        router.visit(route('teacher.quizzes', { is_quizSession: true }));
    };


    const sortedParticipants = computed(() => {
        if (!participants.value) return [];

        // Only sort if the quiz session has ended
        if (quiz_sessionInfo.value?.status === 'ended') {
            return [...participants.value].sort((a, b) => {
                const scoreA = a.latest_attempt?.score ?? 0;
                const scoreB = b.latest_attempt?.score ?? 0;
                return scoreB - scoreA; // descending
            });
        }

        // Otherwise, keep original order
        return participants.value;
    });




    //store the props value in this local variable
    const quiz_sessionInfo = ref(null);
    const participants = ref(null);
    const total_participant = ref(0);
    const participant_completed = ref(0);
    const participant_answering = ref(0);

    let interval = null;
    onMounted(()=>{
        window.bgm.muted = true;
        if(props.quiz_session){
            console.log(props.quiz_session);
            quiz_sessionInfo.value = props.quiz_session;
        }

        if(props.participants){
            participants.value = props.participants;
            total_participant.value = props.totalParticipant;
            participant_completed.value = props.participantCompleted;
            participant_answering.value = props.participantAnswering;
        }

        if(props.average_score || props.highest_score){
            averageScore.value = props.average_score;
            highestScore.value = props.highest_score;
        }

        console.log("Participants: ", participants.value);
        console.log("Total Participant: ", total_participant.value);
        console.log("Completed Participant: ", participant_completed.value);
        console.log("Answering Participant: ", participant_answering.value);

        //refresh the participant data every 5 seconds
       interval = setInterval(fetchParticipants,5000);
    });

    onUnmounted(()=>{
        clearInterval(interval);
    });



    const formatDateTime = (dateTime) => {
        if (!dateTime) return '—';

        const date = new Date(dateTime);

        // Example: "October 3, 2025 - 9:00 PM"
        return date.toLocaleString('en-US', {
            month: 'long',
            day: 'numeric',
            year: 'numeric',
            hour: 'numeric',
            minute: '2-digit',
            hour12: true,
        });
    };

    const formatDateTime2 = (dateTime) => {
        if (!dateTime) return '—';

        const date = new Date(dateTime);
        return date.toLocaleDateString('en-US', {
            month: 'short', // short = "Jan", "Feb", "Mar", ...
            day: 'numeric',
            year: 'numeric',
            hour: 'numeric',      // or '2-digit'
            minute: '2-digit',
            hour12: true  
        });
    };

</script>