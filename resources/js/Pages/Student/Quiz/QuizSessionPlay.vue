<template>

    <div 
        class="w-full h-screen overflow-hidden bg-cover bg-center flex flex-col" 
        :style="`background-image:url(${background})`"
    >

        <header class="w-full p-2">
            <nav class="w-full flex items-center justify-between">
                <div class="flex gap-x-2">
                    <!-- Avatar -->
                    <div class="relative flex items-center cursor-pointer" @click="">

                        <img :src="avatarBg" alt="profile bg" class="w-[120px] md:w-[150px] lg:w-[200px] h-auto">

                        <div class="absolute inset-0 flex items-center gap-2 px-1">
                            <img 
                                :src="displayAvatar" alt="Avatar" 
                                class="w-[30px] md:w-[35px] lg:w-[50px] h-auto object-cover rounded-full"
                            >
                            <span class="font-bold text-md lg:text-2xl">{{ props.username }}</span>
                        </div>

                    </div>
                </div>


                <div class="relative flex items-center" v-if="!isStartQuiz">
                    <img :src="starBg" alt="" class="w-[110px] md:w-[130px] lg:w-[160px] h-auto object-contain">
                    <div class="absolute inset-0 flex items-center justify-center">
                        <span class="text-lg md:text-2xl lg:text-3xl font-bold">{{ props.total_star }}</span>
                    </div>
                </div>

                <div v-else>
                    <button 
                        @click="exitQuiz"
                        class="cursor-pointer transition-transform duration-200 hover:scale-110"
                    >
                        <img :src="exitBtn" alt="" class="object-contain w-[100px] lg:w-[150px] h-auto">
                    </button>
                </div>
            </nav>
        </header>


        <div class="absolute bottom-[3%] lg:bottom-[5%] left-[2%]" v-if="!isStartQuiz">
            <button 
                @click="exitQuiz"
                class="cursor-pointer transition-transform duration-200 hover:scale-110"
            >
                <img :src="exitBtn" alt="" class="object-contain w-[110px] lg:w-[200px] h-auto">
            </button>
        </div>


        <div class="flex-1 flex justify-center items-center p-4 sm:p-8 lg:p-12" v-if="!isStartQuiz">
            <div class="flex flex-col gap-y-5 lg:gap-y-10 w-full max-w-xl lg:max-w-4xl">

                <!-- Title -->
                <div class="bg-gray-300/20 px-6 py-4 sm:px-8 sm:py-5 lg:px-12 lg:py-10 rounded-xl text-center" v-if="props.quiz">
                    <span class="text-2xl sm:text-3xl lg:text-5xl font-extrabold text-white tracking-wide">
                        {{ quiz.title }}
                    </span>
                </div>

                <!-- Info Boxes -->
                <div class="flex flex-col sm:flex-row gap-6 sm:gap-10 items-stretch">
                    <div 
                        class="flex-1 bg-[#337782] px-6 py-4 sm:px-8 sm:py-5 lg:px-12 lg:py-6 rounded-xl flex items-center justify-center" 
                        v-if="props.questionCount"
                    >
                        <span class="text-lg sm:text-2xl lg:text-3xl font-extrabold text-white">
                        Questions: {{ props.questionCount }}
                        </span>
                    </div>

                    <div 
                        class="flex-1 bg-[#823333] px-6 py-4 sm:px-8 sm:py-5 lg:px-12 lg:py-6 rounded-xl flex items-center justify-center"
                        v-if="props.totalTime"
                    >
                        <span class="text-lg sm:text-2xl lg:text-3xl font-extrabold text-white">
                        Time: {{ timeFormatted(props.totalTime) }}
                        </span>
                    </div>
                </div>

                <div class="w-full flex justify-center">
                    <button 
                        @click="startQuiz"
                        class="cursor-pointer transition-transform duration-200 hover:scale-110"
                    >
                        <img :src="startBtn" alt="" class="object-contain w-[110px] md:w-[105px] lg:w-[200px] h-auto">
                    </button>
                </div>

            </div>
        </div>


        <div v-if="isStartQuiz && quizData && !isLoading" class="flex-1 flex justify-center items-center p-4 sm:p-8 lg:p-12">
            <QuizPlayArea 
                :session="sessionData"
                :quiz="quizData"
                :record="quizRecord" 
                @replay-quiz="reattemptQuiz"
            />
        </div>


        <div v-if="isLoading">
            <LoadingContainer />
        </div>

    </div>


</template>

<script setup>
    import axios from 'axios';
    import { computed, onMounted,ref } from 'vue';
    import { route } from 'ziggy-js';
    import QuizPlayArea from '../../../Components/QuizPlayArea.vue';
    import Swal from 'sweetalert2';
    import LoadingContainer from '../../../Components/container/LoadingContainer.vue';
    import { router } from '@inertiajs/vue3';


    const props = defineProps({
        username: String,
        avatar: String,
        total_star:Number,
        questionCount: Number,
        totalTime: Number,
        quiz: Object,
        session: Object,
    });


    const background = '/images/common/backgrounds/quizBg.png';
    const avatarBg = '/images/common/container/profilebg.png';

    const starBg = '/images/common/container/starbg.png';
    const rankbtn = '/images/common/buttons/rankBtn.png';
    const startBtn = '/images/common/buttons/startBtn.png';
    const logo = '/images/common/logo/mathtatag-logo.png';
    const exitBtn = '/images/common/buttons/exitBtn.png';
    const defaultAvatar = '/images/common/avatar/panda.png';

    const isStartQuiz = ref(false);
    const sessionData = ref(null);
    const quizData = ref(null);
    const quizRecord = ref(null);

    const isLoading = ref(false);
    const startQuiz = async () => {

        isLoading.value = true;

        try {
            if(sessionId.value){

                const response = await axios.post(route('quiz_session.startQuiz'),{session_id: sessionId.value});

                if(response.data){
                    sessionData.value = response.data.session;
                    quizData.value = response.data.quiz;
                    quizRecord.value = response.data.quiz_record;

                    isStartQuiz.value = true;
                }
            }

        } catch (err) {
            console.log("Error starting the Quiz: ", err);

             const message =
                err.response?.data?.error ||
                err.response?.data?.message ||
                'Failed to submit answer.';

            // Step 4: Show SweetAlert error popup
            Swal.fire({
                title: 'Something went wrong while starting a quiz.',
                text: message,
                icon: 'error',
                confirmButtonText: 'OK'
            });
        }finally{
            setTimeout(()=>{
                isLoading.value = false;
            }, 3000);
        }
    }

    const exitQuiz = async () => {

        const result = await Swal.fire({
            title: 'Quit Quiz?',
            text: "You can pause now and continue later, but finish before the quiz time is over!",
            icon: 'warning',
            showCancelButton: true,
            confirmButtonColor: '#ef4444', 
            cancelButtonColor: '#6b7280',  
            confirmButtonText: 'Yes, quit',
            cancelButtonText: 'Cancel',
        });

        
        if (!result.isConfirmed){
            isExit.value = false;
            return;
        } 

        router.visit(route('student.index'));

    }


    const reattemptQuiz = async () => {
        const result = await Swal.fire({
            title: "Retake Quiz?",
            text: "Your previous answers will not be counted. Continue?",
            icon: "warning",
            showCancelButton: true,
            confirmButtonText: "Yes, retake",
            cancelButtonText: "Cancel",
        });

        if (!result.isConfirmed) return;

        try {
            // Reset state
            sessionData.value = null;
            quizData.value = null;
            quizRecord.value = null;
            isStartQuiz.value = false;

            // Attempt to start a new quiz
            await startQuiz(); 

        } catch (error) {
            console.error("Reattempt quiz failed:", error);

            // Extract message (from backend if available)
            const errorMessage =
                error.response?.data?.message ||
                "Something went wrong while starting a new attempt.";

            // Show user-friendly feedback
            await Swal.fire({
                title: "Cannot Retake Quiz",
                text: errorMessage,
                icon: "error",
                confirmButtonText: "OK",
            });

            // Optional redirect after failure
            router.visit(route("student.index"));
        }
    };




    

    const timeFormatted = (time) => {
        const seconds = time || 0; 
        const minutes = Math.floor(seconds / 60);
        const remainingSeconds = seconds % 60;

        if (minutes === 0) {
            return `${remainingSeconds} seconds`;
        }

        if (remainingSeconds === 0) {
            return `${minutes} minutes ${minutes > 1 ? 'sec' : ''}`;
        }

        return `${minutes} minutes and ${remainingSeconds} seconds`;
    };

    const displayAvatar = computed(() => {
    
        const pic = props.avatar;

        if(!pic){
        return defaultAvatar;
        }

        console.log("Pic path: ", pic);

        if (pic.startsWith('/')) {
        return pic;
        }

        return `/storage/${pic}`;
    });


    const sessionId = ref(null);
    onMounted(()=>{
        if(props.quiz || props.session){
            console.log("Quiz data: ", props.quiz);
            console.log("Session: ", props.session);

            sessionId.value = props.session.id;
        }

    });

</script>