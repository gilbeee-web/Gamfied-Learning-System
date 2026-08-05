import { ref } from 'vue';

export function useStageNav() {
    // Define reactive state for the stage navigation
    const activeStagePart = ref('instruction');
    const currentStageStatus = ref(''); // This can be initialized based on props or default value

    // Function to update stage based on the part
    const updateStage = (stagePart) => {
        if (stagePart === 'instruction') {
            activeStagePart.value = 'instruction';
        } else if (stagePart === 'interactivity') {
            if (currentStageStatus.value !== 'interactivity_done' && currentStageStatus.value !== 'completed') {
                currentStageStatus.value = 'instruction_done';
            }

            activeStagePart.value = 'interactivity';
            
        } else if (stagePart === 'assessment') {
            if (currentStageStatus.value !== 'completed') {
                currentStageStatus.value = 'interactivity_done';
            }
            activeStagePart.value = 'assessment';
        }
    };

    // Return the state and function to be used in the component
    return {
        activeStagePart,
        currentStageStatus,
        updateStage,
    };
}
