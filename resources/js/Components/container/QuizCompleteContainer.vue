<template>
    <div class="fixed inset-0 bg-[rgba(0,0,0,0.5)] z-50 w-full h-full flex overflow-y-auto items-center justify-center">
        <div class="relative">

            <img :src="quizCompleteContainer" alt="" class="w-70 lg:w-140 h-auto">

            <div class="absolute inset-0 flex flex-col gap-y-5 lg:gap-y-10 justify-center items-center">

                <div class="relative flex items-center">
                    <img :src="starContainer" alt="" class="w-[100px] lg:w-[250px] h-auto object-contain">

                    <div class="absolute inset-0 flex items-center justify-center ml-3">
                        <span class="text-2xl lg:text-5xl font-bold">{{ props.totalStar }}</span>
                    </div>

                </div>


                <div class="w-full flex flex-col gap-y-1 lg:gap-y-3 justify-center"> 
                    
                    <div class="w-full flex flex-col gap-y-1 lg:gap-y-2 justify-center items-center">
                        <div class="relative w-[80%] sm:w-[70%] md:w-[60%] flex justify-start bg-[#D9D9D9] border h-4 sm:h-5 rounded-md" style="border-color: #129E00;"> 
                            <div 
                                class="bg-[#129E00] h-full rounded-md transition-all duration-300" 
                                :style="{ width: accuracy + '%' }" 
                            ></div> 


                            <div
                                class="absolute top-5 -translate-y-1/2 -translate-x-1/2 bg-white text-black text-xs font-semibold px-2 py-[2px] rounded-full shadow-md"
                                :style="{
                                    left: `calc(${accuracy}% - 10px)`, // keeps it centered
                                    transform: 'translateY(-50%)'
                                }"
                            >
                                {{accuracy}}%
                            </div>

                        </div> 
                        <span class="text-sm lg:text-xl font-bold">Accuracy</span>

                    </div>

                    <div class="w-full flex justify-between items-center px-5 lg:px-15">
                        <span class="text-md lg:text-2xl font-bold" v-if="props.totalQuestion">Questions: {{ props.totalQuestion }}</span>
                        <span class="text-md lg:text-2xl font-bold" v-if="props.correctAnswer">Correct answer: {{ props.correctAnswer }}</span>
                    </div>

                </div>

                
                <button 
                    
                    class="cursor-pointer transition-transform duration-200 hover:scale-110"
                    @click="handleAction('replay')"
                >
                    <img :src="replayBtn" alt="Replay Btn" class="object-contain w-30 lg:w-80 h-auto">
                </button>


            </div>



            <div class="absolute bottom-5 lg:bottom-10 w-full flex justify-between px-10 lg:px-20 z-50">
                <button 
                    class="cursor-pointer transition-transform duration-200 hover:scale-110"
                    @click="handleAction('goHome')"
                >
                    <img :src="homeBtn" alt="Home Btn" class="object-contain w-8 lg:w-20 h-auto">
                </button>

                <button 
                    class="cursor-pointer transition-transform duration-200 hover:scale-110"
                    @click="handleAction('next')"
                >
                    <img :src="nextStageBtn" alt="Replay Btn" class="object-contain w-8 lg:w-20 h-auto">
                </button>
            </div>

        </div>
    </div>

</template>

<script setup>

    import { defineProps, computed, defineEmits, onMounted } from 'vue';
    import { router } from '@inertiajs/vue3';
    import { route } from 'ziggy-js';


    const quizCompleteContainer = '/images/common/container/quiz-complete-container.png';
    const starContainer = '/images/common/container/starbg.png';
    const homeBtn = '/images/common/buttons/homeBtn.png';
    const replayBtn = '/images/common/buttons/replayBtn.png';
    const nextStageBtn = '/images/common/buttons/nextStageBtn.png';


    const props = defineProps({
        totalStar: Number,
        totalQuestion: Number,
        correctAnswer: Number,
        
    });

    const emit = defineEmits(['replayQuiz']);

    

    const accuracy = computed(() => {
        if (!props.totalQuestion) return 0 // avoid division by zero

        return Math.round((props.correctAnswer / props.totalQuestion) * 100);
    });


    const handleAction = (action) => {
        if(action === 'goHome'){
            router.visit(route('student.index'));
        }else if(action === 'next'){
            router.visit(route('student.index'), {
                isJoinQuiz: true
            });
        }else{
            emit('replayQuiz');
        }
    }


    const quizComplete_audio = '/audio/common/quiz-complete.mp3';


    onMounted(()=> {
        
        const audio = new Audio(quizComplete_audio);
        audio.volume = 1.0;
        audio.play().catch(() => {});
    
    });

    





</script>