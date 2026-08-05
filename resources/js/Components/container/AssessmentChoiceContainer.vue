<template>
    <div class="w-full relative">
        <img :src="dialogContainer" alt="Dialog Container" class="w-full h-25 md:h-20 lg:h-55">

        <div class="absolute inset-0 flex justify-center items-center lg:top-5 px-3 md:px-5 lg:px-5">
            <span class="flex gap-x-5 lg:gap-x-10">
                <div 
                    :class="[
                        'relative cursor-pointer',
                        props.wrongAnswerId === choice.id ? 'shake-and-red' : '',
                        { 'zoom-pulse': props.attempt >= 4 && choice.is_correct }
                    ]" 
                    v-for="choice in props.choices"
                    
                    @click="selectChoice(choice.is_correct,choice.id)"
                >
                    <img 
                        :src="
                            props.wrongAnswerId === choice.id
                            ? choice_container_wrong_highlighted
                            : (selectedId === choice.id
                                ? choice_container_highlighted
                                : choice_container)
                        " 
                        alt="Choice Container" 
                        class="object-contain w-35 md:w-30 lg:w-70 h-auto"
                    >
                    <div class="absolute w-full flex inset-0 justify-center items-center text-center px-3">
                        <h1
                            v-if="saveLanguage === 'en-US' && props.showChoiceText"
                            :class="selectedId === choice.id ? 'text-yellow-400' : 'text-black'"
                            class="font-extrabold text-sm lg:text-3xl"
                            
                            >
                            {{ choice.choice_text_en }}
                        </h1>

                        <h1
                            :class="selectedId === choice.id ? 'text-yellow-400' : 'text-black'" 
                            class="font-extrabold text-sm lg:text-3xl"
                            v-if="saveLanguage === 'fil-Tagalog' && props.showChoiceText"
                        >
                            {{ choice.choice_text_fil }}
                        </h1>

                        <img 
                            :src="choice.choice_image" 
                            alt="" 
                            class="object-contain w-8 md:w-5 lg:w-20 h-auto"
                            v-if="props.showChoiceImg"
                        >
                    </div>
                </div>
            </span>
        </div>

        <div class="absolute bottom-3 right-3 md:bottom-0 md:right-2 lg:bottom-5 md:right-5">
            <button @click="emitSubmit">
                <img 
                    :src="submitBtn" 
                    alt="Next Button" 
                    class="object-contain w-20 md:w-22 lg:w-32 h-auto cursor-pointer"
                    :class="selectedId ? null : 'opacity-50'"
                >
            </button>
        </div>
    </div>
</template>

<script setup>
    import { ref,defineEmits } from 'vue';
    import { useI18n } from 'vue-i18n';
    import { usePlayButtonSound } from '../../Composables/usePlayButtonSound';

    const dialogContainer = '/images/common/container/npc-dialogue-container.png';
    const submitBtn = '/images/common/buttons/submitBtn.png'
    const choice_container = '/images/common/container/choice-container.png';
    const choice_container_highlighted = '/images/common/container/choice-container-highlighted.png';
    const choice_container_wrong_highlighted = '/images/common/container/choice-container-wrong-highlighted.png';

    const props = defineProps({
        choices: Array,
        attempt: Number,
        showChoiceImg: Boolean,
        showChoiceText: Boolean,
        wrongAnswerId: { type: Number, default: null }
    });

    const {playButton} = usePlayButtonSound();

    const {locale } = useI18n({useScope: 'global'});

    const saveLanguage = locale.value;

    const emit = defineEmits(['clickSubmit']);
    

    const selectedChoice = ref('');
    const selectedId = ref(0);

    const selectChoice = (key,id) => {  
        playButton();
        selectedChoice.value = key;
        selectedId.value = id;
    }

    const emitSubmit = () =>{

        if (selectedChoice.value === null || selectedChoice.value === '') {
            console.log("No choice selected, cannot submit.");
            return;
        }

        emit('clickSubmit', selectedChoice.value,selectedId.value);
        selectedChoice.value = '';
        selectedId.value = 0;
    }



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