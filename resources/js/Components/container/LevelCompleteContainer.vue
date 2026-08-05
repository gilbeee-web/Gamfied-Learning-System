<template>
    <div class="fixed inset-0 bg-[rgba(0,0,0,0.5)] z-50 w-full h-full flex overflow-y-auto items-center justify-center">
        <div class="relative">
            <img :src="level_completeContainer" alt="" class="w-70 lg:w-140 h-auto">
            
            <div class="absolute inset-0 flex flex-col gap-y-5 lg:gap-y-10 justify-center items-center">

                <img :src="star_image" alt="Resume Btn" class="object-contain w-50 lg:w-80 h-auto">
                
                <button 
                    class="cursor-pointer transition-transform duration-200 hover:scale-110"
                    @click="handleAction('replay')"
                >
                    <img :src="replayBtn" alt="Replay Btn" class="object-contain w-50 lg:w-80 h-auto">
                </button>
            </div>

            <div class="absolute bottom-5 lg:bottom-10 w-full flex justify-between px-10 lg:px-20 z-50">
                <button 
                    class="cursor-pointer transition-transform duration-200 hover:scale-110"
                    @click="handleAction('goToHome')"
                >
                    <img :src="homeBtn" alt="Home Btn" class="object-contain w-10 lg:w-20 h-auto">
                </button>

                <button 
                    class="cursor-pointer transition-transform duration-200 hover:scale-110"
                    @click="handleAction('goToNextStage')"
                >
                    <img :src="nextStageBtn" alt="Replay Btn" class="object-contain w-10 lg:w-20 h-auto">
                </button>
            </div>
        </div>
    </div>
</template>

<script setup>

    import { defineEmits, onMounted } from 'vue';

    const level_completeContainer = '/images/common/container/level-complete-container.png'
    const crossBtn = '/images/common/buttons/crossBtn.png';
    const homeBtn = '/images/common/buttons/homeBtn.png';
    const replayBtn = '/images/common/buttons/replayBtn.png';
    const nextStageBtn = '/images/common/buttons/nextStageBtn.png';
    const star_image = '/images/common/star-images.png'


    const emit = defineEmits(['clickReplay', 'clickHome', 'clickNextStage']);


    const handleAction = (action) => {
        console.log("Action: ", action);
        if(action === 'replay'){
            emit('clickReplay');
        }else if(action === 'goToHome'){
            console.log("Emitting go home");
            emit('clickHome');
        }else if(action === 'goToNextStage'){
            emit('clickNextStage');
        }
    }


    const levelComplete_audio = '/audio/common/stage-complete.mp3';


    onMounted(()=> {
        
        const audio = new Audio(levelComplete_audio);
        audio.volume = 1.0;
        audio.play().catch(() => {});
    
    });


</script>