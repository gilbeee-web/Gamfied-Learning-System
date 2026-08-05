<template>
  <div class="fixed inset-0 bg-[rgba(0,0,0,0.5)] z-50 w-full h-full flex items-center justify-center">
    <!-- Container for the loading gif with background highlight -->
    <div class="bg-[#009B50] p-6 rounded-xl shadow-lg flex flex-col justify-center items-center">
        <video autoplay loop muted playsinline class="w-10 h-10">
            <source :src="loading_gif" type="video/webm" />
        </video>

      <span class="text-xl font-semibold" v-if="props.isImporting">Importing...</span>
    </div>
  </div>
</template>


<script setup>
    import { onMounted, ref,defineProps } from 'vue';


    const props = defineProps({
      isImporting: {type: Boolean, default: true}
    });

    const loading_gif = '/images/common/gif/loading2.webm';

    const gifLoaded = ref(false);

    onMounted(() => {
      console.log("loading...");
        // const video = document.createElement('video');
        // video.src = loading_gif;

        // // Use 'onloadeddata' to detect when video is ready
        // video.onloadeddata = () => {
        //     gifLoaded.value = true;
        // };

        // // Optionally, start loading the video
        // video.load();
    });
    

</script>