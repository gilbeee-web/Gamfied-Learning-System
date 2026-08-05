<template>
    <div>
        <input
            :type="type"
            :placeholder="placeholder"
            :value="modelValue"
            @input="$emit('update:modelValue',$event.target.value)"
            class="w-full p-2 border-2 rounded-lg text-[18px] bg-white font-bold font-berlin h-10 focus:outline-none focus:ring-2 focus:ring-gray-700"
            style="border-color: #AAAAAA;"
        >

        <p v-if="error" class="text-red-500 text-sm mt-1">{{ error }}</p>
    </div>
   
</template>

<script setup>
    import { defineProps } from 'vue';

    const props = defineProps({
        modelValue: String,
        type:{String, default: 'text'},
        placeholder: String,
        error: String
    });

    const emit = defineEmits(['update:modelValue']);




</script>