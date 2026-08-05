<template>
    <Instruction 
        :username="props.username" 
        :profile_pic="props.profile_pic" 
        :total-star="props.totalStar"
        :stage-status="currentStageStatus"
        v-if="activeStagePart === 'instruction'"
        @updateisIntructionEnd = "updateStage('interactivity')"
        @skipInstruction="handleSkip"
    />


    <Interactivity 
        :username="props.username" 
        :profile_pic="props.profile_pic" 
        :total-star="props.totalStar"
        :stage-status="currentStageStatus"
        v-if="activeStagePart === 'interactivity'" 
        @updateisInteractivityEnd="updateStage('assessment')"
        @skipInteractivity="handleSkip"
        @backToInstruction="updateStage('instruction')"
    />


    <Assessment 
        v-if="activeStagePart === 'assessment'"
        :username="props.username" 
        :profile_pic="props.profile_pic" 
        :total-star="props.totalStar"
        :stageStatus="currentStageStatus"
        @click-replay="replay"
        @backToInteractivity="updateStage('interactivity')"
    />

    



</template>

<script setup>
    import { watch,defineProps } from 'vue';
    import Instruction from './Instruction.vue';
    import Interactivity from './Interactivity.vue';
    import Assessment from './Assessment.vue';
    import { useStageNav } from '../../../../Composables/useStageNav';

    const props = defineProps({
        username: String,
        profile_pic: String,
        totalStar: Number,
        stageStatus: String
    });


    console.log("Index stage Status: ", props.stageStatus);
    const { activeStagePart, currentStageStatus, updateStage } = useStageNav();
    currentStageStatus.value = props.stageStatus;


    watch(currentStageStatus, (newStageStatus) => {
        if (newStageStatus !== 'completed') {
            console.log("Updated stage status: ", newStageStatus);
        }
    });
    

    const replay = () => {
        currentStageStatus.value = 'completed';
        activeStagePart.value = 'instruction';
    }


    function handleSkip(page){
        if(page === 'instruction'){
            activeStagePart.value = 'interactivity';
        }else if(page === 'interactivity'){
            activeStagePart.value = 'assessment';
        }
    }

</script>