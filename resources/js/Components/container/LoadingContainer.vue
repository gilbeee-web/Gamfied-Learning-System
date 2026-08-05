<template>
  <div class="fixed inset-0 bg-[rgba(0,0,0,0.5)] z-50 w-full h-full flex items-center justify-center">
    <!-- Container for the loading gif with background highlight -->
    <div class="bg-white p-6 rounded-xl shadow-lg flex flex-col justify-center items-center" v-if="gifLoaded">
      <img :src="loading_gif" alt="Loading" class="w-32 h-32 object-contain">

      <span class="text-xl font-semibold">{{ props.status ? props.status : 'Loading'}}...</span>
    </div>
  </div>
</template>


<script setup>
  import { onMounted, ref,defineProps } from 'vue';

  const loading_gif = '/images/common/gif/loading.gif';


  const props = defineProps({
    status: String
  });

  const gifLoaded = ref(false);

  onMounted(()=>{
      const img = new Image();
      img.src = loading_gif;
      img.onload = () => {
          gifLoaded.value = true;
      }
  });
    

</script>