<template>

    <div class="w-full relative">
        <img :src="dialogContainer" alt="Dialog Container" class="w-full h-25 md:h-27 lg:h-55">

        <div class="absolute inset-0 py-2 lg:py-5 px-5 lg:px-7">
            <span class="text-md md:text-lg lg:text-[28px] font-bold">{{ props.dialogue }}</span>
        </div>

        <div class="absolute bottom-3 right-2 lg:bottom-5 md:right-3 lg:right-5 flex gap-x-2 lg:gap-x-5">
            <button @click="emitAction('replay')" v-if="isInstruction">
                <img :src="replayBtn" alt="Next Button" class="object-contain w-20 lg:w-30 h-auto cursor-pointer">
            </button>

            <button @click="emitAction('next')" v-if="!isFeedback">
                <img :src="skipBtn" alt="Next Button" class="object-contain w-20 lg:w-30 h-auto cursor-pointer">
            </button>
        </div>
    </div>

</template>

<script setup>

    import { usePlayButtonSound } from '../../Composables/usePlayButtonSound';

    const dialogContainer = '/images/common/container/npc-dialogue-container.png';
    const skipBtn = '/images/common/buttons/skip-btn.png';
    const replayBtn = '/images/common/buttons/replay-btn.png';

    const {playButton} = usePlayButtonSound();

    const props = defineProps({
        dialogue: String,
        isInstruction: { type: Boolean, default: false },
        isFeedback: { type: Boolean, default: false }
    });


    const emit = defineEmits(['clickNext', 'clickReplay']);

    const emitAction = (action) => {
        playButton();
        if(action === 'next'){
            emit('clickNext');
        }else if(action === 'replay'){
            emit('clickReplay');
        }
        
    }


</script>