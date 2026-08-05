import { ref, onBeforeUnmount } from 'vue';

export function useTypewriter(initialSpeed = 2000) {

    const text = ref(''); //current text shown
    const isTyping = ref(false)   // typing in progress
    const isPaused = ref(false)   // paused state or status
    const speed = ref(initialSpeed); // type speed

    let timer = null; // stores the setTimeout id so we can stop it
    let line = ''; // the full string we’re typing out
    let index = 0; // index of the current character being typed
    let onDone = null; //optional callback function to run when typing finishes

    // Cancels any active setTimeout (so typing doesn’t continue)
    function clearTimer(){
        if(timer){
            clearTimeout(timer);
            timer = null;
        }
    }

    function typeNextChar(){

        // stop if typing was cancelled
        if(!isTyping.value){
            return;
        }

        if(isPaused.value){
            timer = setTimeout(typeNextChar,50); // if paused, wait and try again
            return;
        }

        //check kung meron pang natirang character na need i-type then i-add kung meron pa
        if(index < line.length){
            text.value += line[index++];
            timer = setTimeout(typeNextChar,speed.value);
        }else{
            isTyping.value = false; //typing is done
            onDone?.();
        }

    }



    function play(lineParam,onDoneParam){
        clearTimer(); //reset the timer
        if(lineParam){
            line = lineParam;
        }else{
            line = '';
        }

        index = 0;
        text.value = '';
        isTyping.value = true;
        isPaused.value = false;

        if(typeof onDoneParam === "function"){
            onDone = onDoneParam;
        }else{
            onDone = null;
        }

        typeNextChar();
    }


    function pause() {
        if(isTyping.value){
            isPaused.value = true;
        }
    }


    function resume(){
        if(isTyping.value){
            isPaused.value = false;
        }
    }


    function skip(){
        if(!line){
            return;
        }

        clearTimer();
        text.value = line; // immediately show full line
        index = line.length; // mark as finished
        isTyping.value = false;
        isPaused.value = false;
        onDone?.(); //trigger callback
    }

    function setSpeed(ms) { 
        speed.value = Math.max(0, Number(ms) || 0);
    }

    function stop() {
        clearTimer()
        isTyping.value = false
        isPaused.value = false
    }


    onBeforeUnmount(stop) // clean up after using this composable function

    return{
        text, 
        isTyping, 
        isPaused,
        speed,
        play,
        pause,
        resume,
        skip,
        setSpeed, 
        stop
    }


}