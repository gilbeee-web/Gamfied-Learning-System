<template>
    <div class="w-full h-screen overflow-hidden">
        <div class="portrait:flex landscape:hidden items-center justify-center h-full w-full bg-black text-white">
            <div>
                <img :src="rotateIcon" alt="Rotate icon" class="w-20 lg:w-30 h-auto">
            </div>
        </div>
        <div 
            class="w-full min-h-screen bg-cover bg-center portrait:hidden landscape:block" 
            :style="`background-image:url(${props.background})`"
        >
            <header class="w-full p-2">
                <nav class="w-full flex items-center justify-between">
                    <!-- Avatar -->
                    <div class="relative flex items-center">
                        <img :src="avatarBg" alt="" class="w-[100px] md:w-[120px] lg:w-[200px] h-auto">
                        <div class="absolute inset-0 flex items-center gap-2 px-1">
                            <img :src="displayAvatar" alt="Avatar" class="w-[20px] md:w-[25px] lg:w-[50px] h-auto object-cover rounded-full">
                            <span class="font-bold text-md lg:text-2xl">{{ props.username }}</span>
                        </div>
                    </div>

                    <div 
                        :class="[
                            'flex flex-1 justify-center',
                            isInstruction ? 'lg:ml-20 ml-25' : ''
                        ]"
                    >
                        <button @click="menu" class="cursor-pointer">
                            <img :src="menuBtn" alt="Menu Button" class="object-contain w-10 md:w-10 lg:w-15 h-auto">
                        </button>
                        
                    </div>


                    <div class="flex gap-x-5 md:gap-x-2 items-center">
                        <div class="flex gap-x-10" v-if="props.isInstruction">
                            <button @click="emitMode('auto')" v-if="props.mode === 'reading'" class="cursor-pointer">
                                <img :src="offAutoRead" alt="" class="object-contain w-25 md:w-30 lg:w-40 h-auto">
                            </button>

                            <button @click="emitMode('reading')" v-if="props.mode === 'auto'" class="cursor-pointer">
                                <img :src="autoRead" alt="" class="object-contain w-25 md:w-30 lg:w-40 h-auto">
                            </button>
                        </div>


                        <!-- Stars -->
                        <div class="relative flex items-center">
                            <img :src="starBg" alt="" class="w-[80px] md:w-[100px] lg:w-[160px] h-auto object-contain">
                            <div class="absolute inset-0 flex items-center justify-center">
                                <span class="text-lg md:text-xl lg:text-3xl font-bold">{{ props.totalStar }}</span>
                            </div>
                        </div>
                    </div>
                   

                </nav>
            </header>
            
            <main class="flex-1 relative">
                <slot />

                <FullScreenPrompt 
                    :show="showFullscreenPrompt" 
                    :enter="enterFullscreen" 
                />
                
            </main>

        </div>
    </div>
    
    
</template>

<script setup>
    import { usePlayButtonSound } from '../Composables/usePlayButtonSound';
    import { defineProps, ref, defineEmits, onMounted, onUnmounted, computed } from 'vue';
    import FullScreenPrompt from '../Components/FullScreenPrompt.vue';
    import useFullscreen from '../Composables/useFullScreen';
    

    const avatarBg = '/images/common/container/profilebg.png';
    const starBg = '/images/common/container/starbg.png';
    const menuBtn = '/images/common/buttons/menuBtn.png';
    const autoRead = '/images/common/buttons/auto-read-on.png';
    const offAutoRead = '/images/common/buttons/auto-read-off.png';
    const rotateIcon = '/images/common/buttons/rotate-icon.png';

    
    

    const props = defineProps({
        background: String,
        avatar: String,
        username: String,
        totalStar: Number,
        mode: String,
        isInstruction: { type: Boolean, default: false },
    });

    const emit = defineEmits(['clickMenu', 'clickMode']);

    const {playButton} = usePlayButtonSound();

    const { 
        showFullscreenPrompt, 
        enterFullscreen 
    } = useFullscreen();
  


    const menu = () =>{
        playButton();
        emit('clickMenu');
    }

    const emitMode = (mode) => {
        playButton();
        emit('clickMode', mode);
    }

    
    const defaultAvatar = '/images/common/avatar/panda.png';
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

    console.log("profile pic props: ", props.avatar);


    
</script>