import { watch,ref } from "vue";

export function useLineAwait(
    {isTyping,currentAudio,isPlaying},
    { onEndedOnce, safetyTimeouts = 15000} = {}
){

    const pendingAuto = ref(null);  // holds a cancel function for the current waiter

    
    function cancelPendingAuto() {
        try { 
            pendingAuto.value?.(); 
        }catch{
            console.log("error in cancel Pending auto");
        }
        pendingAuto.value = null;
    }

    //this is the function that checks if the typing animation is already done 
    function waitForTypingEnd(){
        return new Promise((resolve) =>{
            if(!isTyping.value){
                return resolve();
            }

            const stop = watch(isTyping, (v) =>{
                if(!v){
                    stop();
                    resolve();
                }
            })
            pendingAuto.value = () => {
                try {
                    stop();
                } catch{}
            }
        })
    }

    function waitForAudioEnd() {
        return new Promise((resolve) => {
            if (!currentAudio.value){
                return resolve();
            } 
            const off = onEndedOnce(() => resolve());
            pendingAuto.value = () => off();
        });
    }


    function waitForLineEnd() {
        return Promise.all([waitForTypingEnd(), waitForAudioEnd()]);
    }

    return{
        waitForTypingEnd,
        waitForAudioEnd,
        waitForLineEnd,
        cancelPendingAuto
    }



}