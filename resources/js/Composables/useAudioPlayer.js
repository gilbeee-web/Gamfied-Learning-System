import { ref, onBeforeUnmount, computed } from 'vue';

export function useAudioPlayer() {

  const audioEl = ref(null); // the actual HTMLAudioElement
  const isPlaying = ref(false); // flag to check if the audio is playing
  const currentSrc = ref(null); // which audio file is loaded
  const volume = ref(1); // audio volume adjust var


  //creating audio element and with pre-load sets to auto to fetch the audio. Using event listeners to sync audio state
  if (typeof window !== 'undefined' && !audioEl.value) {
    audioEl.value = new Audio();
    audioEl.value.preload = 'auto';
    audioEl.value.addEventListener('ended', () => { isPlaying.value = false; });
    audioEl.value.addEventListener('pause', () => { isPlaying.value = false; });
    audioEl.value.addEventListener('play',  () => { isPlaying.value = true;  });
  }

  function load(src) {

    //check if there is audio loaded value with src
    if (!audioEl.value || !src){
        return;
    } 

    //if same source do nothing
    if (currentSrc.value === src){
        return;
    } 

    //else set new src and prepare or load it
    stop();
    currentSrc.value = src;
    audioEl.value.src = src;
    audioEl.value.load();
  }

  async function playAudio() {

    // if audio element has no value, stop
    if (!audioEl.value){
        return;
    } 
    
    audioEl.value.volume = volume.value;

    try { 
        await audioEl.value.play(); 
    } catch {
        console.log("There's a Problem playing the audio");
    }
  }

  function pauseAudio() { 
    if(audioEl.value){
        audioEl.value.pause();
    }
    // audioEl.value?.pause(); 
  }


    function stopAudio() {
        if (audioEl.value){ 
            audioEl.value.pause(); 
            try{ 
                audioEl.value.currentTime = 0; 
            }catch{
                console.log("Error reseting the audio");
            } 
        } 
    }


    function setVolume(v) { 
        const n = Number(v);
        
        // convert 0–100 slider value to 0–1 range
        const normalized = n > 1 ? n / 100 : n;
        

        volume.value = Math.min(1, Math.max(0, normalized));

        if (audioEl.value){
            audioEl.value.volume = volume.value; 
        }
    }


    

    function checkAudioEnd(el, epsilon = 0.06) {
        if (!el) return true; // treat as done if no element
        // ended flag covers the normal case
        if (el.ended) return true;

        // If duration is known, check proximity to the end
        const d = el.duration;
        const t = el.currentTime;
        if (Number.isFinite(d) && d > 0) {
            return t >= d - epsilon;
        }
        // If we don't know duration yet, we can't decide — assume not ended
        return false;
    }


    function onEndedOnce(handler, epsilon = 0.06) {
        const el = audioEl.value;

        if (!el || typeof handler !== 'function'){
            return () => {};
        } 

        // If already ended (or essentially at the end), fire immediately
        if (checkAudioEnd(el, epsilon)) {
            // Call on next microtask to keep behavior consistent
            Promise.resolve().then(handler);
            return () => {};
        }

        const wrapped = () => { 
            el.removeEventListener('ended', wrapped); 
            handler(); 
        };

        el.addEventListener('ended', wrapped);

        return () => el.removeEventListener('ended', wrapped);
    }

    const isAudioEnded = computed(() => !!audioEl.value?.ended);


    onBeforeUnmount(() => { 
        stop(); 
        if (audioEl.value){
            audioEl.value.src = ''; 
        } 
    });

    return { 
        isPlaying, 
        currentSrc, 
        load, playAudio, pauseAudio, stopAudio, setVolume, onEndedOnce, checkAudioEnd,
        volume,
        audioEl,
        isAudioEnded
    };
}
