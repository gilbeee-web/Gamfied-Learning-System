<template>
  <div 
    v-if="show" 
    class="fixed inset-0 bg-black/60 flex items-center justify-center z-50"
  >
    <div class="bg-white p-6 rounded-xl max-w-xs text-center shadow-xl">
      <h2 class="text-lg font-bold mb-3">Fullscreen Recommended</h2>
      <p class="text-sm text-gray-600 mb-4">
        For the best experience, please re-enter fullscreen mode.
      </p>

      <button 
        @click="enter" 
        class="px-4 py-2 bg-blue-600 text-white rounded-md w-full"
      >
        Enter Fullscreen
      </button>
    </div>
  </div>
</template>

<script setup>
    import { defineProps } from 'vue';

    defineProps({
      show: Boolean,
      enter: Function
    });


</script>
