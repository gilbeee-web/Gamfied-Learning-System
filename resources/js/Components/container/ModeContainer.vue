<template>
    <div class="flex gap-x-10">
        <button @click="emitMode('auto')">
            <img :src="autoBtn" alt="" class="object-contain w-15 h-auto">
        </button>

        <button @click="emitMode('reading')">
            <img :src="readBtn" alt="" class="object-contain w-15 h-auto">
        </button>
    </div>
</template>

<script setup>

    import { defineEmits, defineProps } from 'vue';

    const readBtn = '/images/common/buttons/readBtn.png';
    const autoBtn = '/images/common/buttons/autoBtn.png';

    const props = defineProps({
        mode: String
    });

    const emit = defineEmits(['clickMode']);


    const emitMode = (mode) => {
        emit('clickMode', mode);
    }



</script>