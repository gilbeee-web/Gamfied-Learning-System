<template>

    <div v-if="props.stageCategory === 'numberOperation'">
        <NumberOperationStages 
            :stage-name="props.stageName" 
            :stage-status="props.stageStatus"
            :username="props.username" 
            :profile_pic="props.profile_pic" 
            :totalStar="props.totalStar"
        />
    </div>


</template>

<script setup>

    import NumberOperationStages from '../grade2/number-operations/Index.vue';
    import { defineProps } from 'vue';

    const props = defineProps({
        stageName: String,
        stageStatus: String,
        stageCategory: String,
        username: String,
        profile_pic: String,
        totalStar: Number
    });

    console.log("Grade 2 Stage Status: ", props.stageStatus);
    console.log("Grade 2 StageName: ", props.stageName);
    console.log("Grade 2 Stage category: ", props.stageCategory);

    

</script>