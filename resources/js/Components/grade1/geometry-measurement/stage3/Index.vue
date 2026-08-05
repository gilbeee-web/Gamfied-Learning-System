<template>
    <Instruction
        :username="props.username" 
        :profile_pic="props.profile_pic" 
        :total-star="props.totalStar"
        :stage-status="currentStageStatus"
        @updateisIntructionEnd="updateStage('interactivity')" 
        @skipInstruction="handleSkip"
        v-if="activeStagePart === 'instruction'"
    />

    <Interactivity
        :username="props.username" 
        :profile_pic="props.profile_pic" 
        :total-star="props.totalStar"
        :stage-status="currentStageStatus"
        @updateisInteractivityEnd="updateStage('assessment')"
        @skipInteractivity="handleSkip"
        @backToInstruction="updateStage('instruction')"
        v-if="activeStagePart === 'interactivity'"
    />

    <Assessment
        :username="props.username" 
        :profile_pic="props.profile_pic" 
        :total-star="props.totalStar"
        :stage-status="currentStageStatus"
        @clickReplay="replay"
        @backToInteractivity="updateStage('interactivity')"
        v-if="activeStagePart === 'assessment'"
    />


</template>
<script setup>
    import Instruction from './Instruction.vue';
    import Interactivity from './Interactivity.vue';
    import Assessment from './Assessment.vue';
    import { defineProps,ref,watch } from 'vue';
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