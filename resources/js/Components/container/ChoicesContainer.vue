<template>
    <div class="w-full relative">
        <img :src="dialogContainer" alt="Dialog Container" class="w-full h-25 md:h-27 lg:h-55">

        <div class="absolute inset-0 flex justify-center items-center md:py-3 lg:top-5 px-3 md:px-5 lg:px-5">
            <span class="flex gap-x-10 lg:gap-x-20">
                <img 
                    v-for="choice in choices"
                    :key="choice.key"
                    :src="selectedChoice === choice.key ? choice.img_highlighted: choice.img" 
                    :class="[
                        'object-contain w-25 lg:w-45 h-auto cursor-pointer transition-transform duration-150',
                        props.attempt >= 4 && choice.isCorrect ? 'zoom-pulse' : ''
                    ]" 
                    alt="Choice"
                    @click="selectChoice(choice.key, choice.audio)"
                >
            </span>
        </div>

        <div class="absolute bottom-3 right-2 md:bottom-2 md:right-3 lg:right-5">
            <button @click="emitNext">
                <img 
                    :src="submitBtn" 
                    alt="Next Button" 
                    class="object-contain w-20 md:w-25 lg:w-40 h-auto cursor-pointer"
                    :class="selectedChoice ? null : 'opacity-50'"
                >
            </button>
        </div>
    </div>
</template>
<script setup>
    import { ref,defineEmits } from 'vue';
    import {useAudioPlayer} from '../../Composables/useAudioPlayer';
    import { usePlayButtonSound } from '../../Composables/usePlayButtonSound';


    const props = defineProps({
        choices: Array,
        attempt: Number,
        isWaiting: Boolean,
        // wrongKey: { type: String, default: '' }
    });

    console.log("Attempt Child: ", props.attempt);

    const {playButton} = usePlayButtonSound();

    


    // const emit = defineEmits(['clickNext', 'choiceSelected']);
    const emit = defineEmits(['clickNext']);

    const selectedChoice = ref('');

    const selectChoice = (key, audioSrc = null) => {
        if(props.isWaiting){
            return;
        }

        playButton();

        if(audioSrc){
            const choiceAudio =  new Audio(audioSrc);
            choiceAudio.volume = 0.5;
            choiceAudio.play().catch(()=> {});
        }
      
        selectedChoice.value = key;
    }

    const emitNext = () =>{
        emit('clickNext',selectedChoice.value);
        selectedChoice.value = '';
    } 

    const dialogContainer = '/images/common/container/npc-dialogue-container.png';
    const submitBtn = '/images/common/buttons/submitBtn.png'

</script>

<style scoped>
@keyframes smoothShakeX {
  0%, 100% { transform: translateX(0); }
  25% { transform: translateX(-4px); }
  50% { transform: translateX(4px); }
  75% { transform: translateX(-3px); }
}

.shake-and-red {
  animation: smoothShakeX 0.4s ease-in-out 4; /* ~1.6s total */
}



@keyframes zoomPulse {
  0%, 100% { transform: scale(1); }
  50%      { transform: scale(1.08); }
}

/* run 3 pulses; use 'infinite' if you want it to keep going */
.zoom-pulse {
  animation: zoomPulse 0.8s ease-in-out infinite;
}

/* respect reduced-motion users */
@media (prefers-reduced-motion: reduce) {
  .zoom-pulse { animation: none; }
}
</style>