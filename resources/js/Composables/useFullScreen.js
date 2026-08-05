import { ref, onMounted, onUnmounted } from 'vue';

export default function useFullscreen() {
    const isFullscreen = ref(false);
    const showFullscreenPrompt = ref(false);

    const isMobileOrTablet = () => {
        const width = window.innerWidth;
        return width >= 320 && width <= 1024; // sm and md sizes
    };

    const enterFullscreen = () => {
        const el = document.documentElement;

        if (el.requestFullscreen && isMobileOrTablet()) {
            console.log("Enter full screen mode!");
            el.requestFullscreen();
        }
    };

    const exitFullscreen = () => {
        if (document.fullscreenElement) {
            document.exitFullscreen();
            console.log("Exit full screen mode!");
        }
    };

    const handleFullscreenChange = () => {
        isFullscreen.value = !!document.fullscreenElement;

        if (isFullscreen.value) {
            // Hide the modal when fullscreen is active
            showFullscreenPrompt.value = false;
        } else if (!isFullscreen.value && isMobileOrTablet()) {
            // Show the modal if user exited fullscreen
            showFullscreenPrompt.value = true;
        }
    };


    onMounted(() => {
        window.addEventListener("fullscreenchange", handleFullscreenChange);

        // 🔥 Check initial load (page refresh)
        if (!document.fullscreenElement && isMobileOrTablet()) {
            showFullscreenPrompt.value = true;
        }
    });

    

    onUnmounted(() => {
        window.removeEventListener("fullscreenchange", handleFullscreenChange);
    });

    return {
        isFullscreen,
        showFullscreenPrompt,
        enterFullscreen,
        exitFullscreen
    };
}
