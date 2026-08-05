<template>

    <Grade1Stages 
        v-if="props.grade_level === 'Grade 1'"
        :stage-name="props.stageName" 
        :stage-status="props.stageStatus"
        :stage-category="props.stageCategory"
        :username="props.username" 
        :profile_pic="props.profile_pic" 
        :total-star="props.totalStar"
    />


    <Grade2Stages
        v-else-if="props.grade_level === 'Grade 2'" 
        :stage-name="props.stageName" 
        :stage-status="props.stageStatus"
        :stage-category="props.stageCategory"
        :username="props.username" 
        :profile_pic="props.profile_pic" 
        :total-star="props.totalStar"
    />

    <Grade3Stages
        v-else-if="props.grade_level === 'Grade 3'" 
        :stage-name="props.stageName" 
        :stage-status="props.stageStatus"
        :stage-category="props.stageCategory"
        :username="props.username" 
        :profile_pic="props.profile_pic" 
        :total-star="props.totalStar"
    />



</template>

<script setup>
    // import Grade1Stage from '../../Components/grade1/geometry-measurement/stage1/Index.vue';
    import Grade1Stages from '../../Components/grade1/Grade1Stages.vue';
    import Grade2Stages from '../../Components/grade2/Grade2Stages.vue';
    import Grade3Stages from '../../Components/grade3/Grade3Stages.vue';

    import { defineProps } from 'vue';

    const props = defineProps({
        stageName: String, //from controller from index student pass using router.visit with parameter
        stageStatus: String,
        stageCategory: String,
        username: String,
        profile_pic: String,
        totalStar: Number,
        grade_level: String
    });

    console.log("Total Star: ", props.totalStar);
    console.log("Stage page: ", props.stageName);
    console.log("Stage status: ", props.stageStatus);
    console.log("Grade Level: ", props.grade_level);
    console.log("Profile pic: ", props.profile_pic);

    
</script>