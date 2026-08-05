export function usePlayButtonSound(buttonSoundVolume = 0.5, defaultSrc = "/audio/common/buttonSound.mp3"){

    function playButton(){
        const btn = new Audio(defaultSrc);
        btn.volume = buttonSoundVolume;
        btn.play().catch(() => {});
    }


    return { playButton}
}