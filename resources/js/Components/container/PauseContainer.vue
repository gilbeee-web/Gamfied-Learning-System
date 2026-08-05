<template>
    <div class="fixed inset-0 bg-[rgba(0,0,0,0.5)] z-50 w-full h-full flex overflow-y-auto items-center justify-center gap-x-5">

        <div class="w-full flex items-center justify-center">
            <div class="relative ml-30">
                <img :src="pauseContainer" alt="" class="w-70 lg:w-120 h-auto">
                <div class="absolute top-0 right-[-0.5rem] lg:right-[-1rem] cursor-pointer transition-transform duration-200 hover:scale-110 z-50">
                    <button @click="resume"> 
                        <img :src="crossBtn" alt="" class="object-contain w-10 lg:w-20 h-auto">
                    </button>
                </div>

                <div class="absolute inset-0 flex flex-col gap-y-5 pt-10 lg:gap-y-10 justify-center items-center">
                    <button class="cursor-pointer transition-transform duration-200 hover:scale-110" @click="resume">
                        <img :src="resumeBtn" alt="Resume Btn" class="object-contain w-50 lg:w-80 h-auto">
                    </button>
                    <button class="cursor-pointer transition-transform duration-200 hover:scale-110" @click="exit">
                        <img :src="exitBtn" alt="Resume Btn" class="object-contain w-50 lg:w-80 h-auto">
                    </button>
                </div>
            </div>

            <div class="flex flex-col gap-y-2">
                <div class="flex gap-x-3 items-center" v-if="props.isShowAdjustVol">
                    <img :src="audioIcon" alt="" class="object-contain w-10 lg:w-20 h-auto">
                    <input 
                        type="range" min="0" max="100" 
                        class="slider w-full h-2 lg:h-5 bg-gray-300 rounded-lg appearance-none cursor-pointer"
                        v-model.number="sfx"
                    >
                </div>

                <div class="flex gap-x-3 items-start">
                    <button @click="toggleMuteBgm">
                        <img 
                            :src="isMute ? muteIcon : musicIcon" 
                            alt="" 
                            class="object-contain w-10 lg:w-20 h-auto"
                        >
                    </button>                    
                </div>

            </div>
            
            
        </div>
    </div>
</template>

<script setup>
    import { defineProps, defineEmits, onMounted, ref, onUnmounted, watch } from 'vue';    
    import { usePlayButtonSound } from '../../Composables/usePlayButtonSound';

    const pauseContainer = '/images/common/container/pause-container.png';
    const resumeBtn = '/images/common/buttons/resumeBtn.png';
    const exitBtn = '/images/common/buttons/exitBtn.png';
    const crossBtn = '/images/common/buttons/crossBtn.png';

    const musicIcon = '/icons/music-icon.png';
    const audioIcon = '/icons/audio-icon.png';
    const muteIcon = '/icons/musicOff-icon.png';

    const {playButton} = usePlayButtonSound();


    const props = defineProps({
        sfxVol: {type: Number, default: 100},
        isShowAdjustVol: {type: Boolean, default: true},
        isMute:Boolean
    });

    const emit = defineEmits(['clickResume', 'clickExit', 'update:sfxVolume', 'toggleMute']);

    
    const sfx = ref(props.sfxVol);

    watch(() => props.sfxVol, (v) => { sfx.value = v; });

    // Watch for changes and emit updates to parent
    watch(sfx, (val) => emit("update:sfxVolume", val));
   



    const exit = () =>{
        playButton();
        console.log("Emitting exit..");
        emit('clickExit');
    }


    const resume = () =>{
        playButton();
        emit('clickResume');
    }


    const toggleMuteBgm = () => {
        emit('toggleMute'); // tell parent to update the value
    };


    onMounted(()=>{
        playButton();
        window.bgm.volume = 0.5;
        
    });





</script>

<style>
.slider::-webkit-slider-thumb {
  -webkit-appearance: none;
  appearance: none;
  width: 1.5rem;   /* 24px */
  height: 2.5rem;
  border-radius: 10px;
  background: white;
  border: 4px solid black; /* Tailwind blue-500 */
  cursor: pointer;
  transition: transform 0.2s;
}
.slider::-webkit-slider-thumb:hover {
  transform: scale(1.1);
}
.slider::-moz-range-thumb {
  width: 1.5rem;
  height: 1.5rem;
  border-radius: 0;
  background: white;
  border: 4px solid rgb(59 130 246);
  cursor: pointer;
  transition: transform 0.2s;
}
.slider::-moz-range-thumb:hover {
  transform: scale(1.1);
}
</style>