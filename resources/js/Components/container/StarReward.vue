<template>
    <div class="fixed inset-0 bg-[rgba(0,0,0,0.5)] z-50 w-full h-full flex overflow-y-auto items-center justify-center">
        <div class="relative" v-if="gifLoaded">
            <img :src="star_reward_gif" alt="" class="object-contain w-40 h-40 lg:w-60 h-60">

            <div class="absolute inset-0 w-full flex justify-center items-center">
                <h1 class="text-[34px] font-bold">+5</h1>
            </div>
        </div>
    </div>
</template>

<script setup>
import { ref, onMounted } from 'vue';


    const star_reward_gif = '/images/common/gif/stars-animation.gif';

    const gifLoaded = ref(false)
    onMounted(()=>{
        const img = new Image();
        img.src = star_reward_gif;
        img.onload = () => {
            gifLoaded.value = true;
        }
    });

</script>