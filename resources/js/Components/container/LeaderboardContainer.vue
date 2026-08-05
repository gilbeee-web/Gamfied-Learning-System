<template>

    <div class="fixed inset-0 bg-[rgba(0,0,0,0.5)] z-50 w-full h-full flex overflow-y-auto items-center justify-center">
        <div class="relative w-full max-w-[300px] lg:max-w-[520px] mx-auto">

            <img :src="rankContainer" alt="rank container" class="w-full h-auto select-none pointer-events-none">

            <div class="absolute top-[20px] lg:top-[30px] right-[-.5rem] z-99">
                <button class="cursor-pointer" @click="closeLeaderboard">
                    <img :src="crossBtn" alt="" class="object-contain w-[35px] lg:w-[50px] h-auto">
                </button>
            </div>


            <div class="absolute top-[25%] left-0 w-full px-6" v-if="props.leaderboards && props.leaderboards.length > 1">
                <div class="space-y-2">
                    <div 
                        v-for="student in props.leaderboards"
                        :key="student.id"
                        class="flex items-center justify-between px-2 lg:px-4 lg:py-2 rounded-xl"
                    >

                        <div
                            class=" w-8 h-8 lg:w-10 lg:h-10 rounded-full flex items-center justify-center font-bold text-white text-lg"
                            :style="{ backgroundColor: '#4da3ff' }"
                        >
                            {{ student.rank }}
                        </div>

                        <div class="flex-1 mx-4 flex items-center">

                            <div class="relative" v-if="student.student_id === props.student_id">
                                <img :src="dataContainer" alt="" class="object-contain max-w-[100px] lg:max-w-[200px] h-auto">
                                <span class="absolute inset-0 flex justify-center items-center text-lg lg:text-2xl text-[#5c3a0f] font-extrabold">
                                    {{ student.username }}
                                </span>
                            </div>

                            <div v-else>
                                <img :src="anonymousContainer" alt="" class="object-contain max-w-[100px] lg:w-[200px] h-auto"></img>
                            </div>

                        </div>


                        <div class="relative">
                            <img :src="dataContainer" alt="" class="w-[80px] lg:w-[150px] h-auto object-contain">

                            <div class="absolute top-[-.5rem] w-full flex justify-center items-center">
                                <img :src="star" alt="star" class="object-contain w-[13px] lg:w-[20px] h-auto">
                            </div>

                            <span class="absolute inset-0 flex justify-center items-center font-bold text-[#5c3a0f] text-md lg:text-xl">
                                {{ student.total_star }}
                            </span>
                        </div>


                    </div>
                </div>
            </div>


            <div 
                v-else
                class="absolute inset-0 flex justify-center items-center text-center"
            >
                <span class="font-bold text-[#5c3a0f] text-xl lg:text-3xl">No Leaderboards data yet</span>
            </div>

        </div>
    </div>


</template>

<script setup>

    import { defineProps, onMounted } from 'vue';
    import { usePlayButtonSound } from '../../Composables/usePlayButtonSound';


    const props = defineProps({
        leaderboards: [Array, Object],
        student_id: Number
    });

    const emit = defineEmits(['closeLeaderboard']);


    const rankContainer = '/images/common/container/leaderboard-container.png';
    const star = '/images/common/container/star.png';
    const anonymousContainer = '/images/common/container/anonymous-container.png';
    const dataContainer = '/images/common/container/data-container.png';
    const crossBtn = '/images/common/buttons/crossBtn.png';

    const {playButton} = usePlayButtonSound();

    const closeLeaderboard = () => {
        playButton();
        emit('closeLeaderboard');
    }


    onMounted(()=>{
        console.log("Rank data: ", props.leaderboards);
        console.log("Student id: ", props.student_id);
    })


</script>