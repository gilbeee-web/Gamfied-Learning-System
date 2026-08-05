<template>


    <TwoDShapesStage 
        v-if="props.stageName === 'two-dimensional-shapes'" 
        :stageStatus="props.stageStatus"
        :profile_pic="props.profile_pic" 
        :username="props.username" 
        :totalStar="props.totalStar"
    />

    <TimeHour 
        v-if="props.stageName === 'time-hour'" 
        :profile_pic="props.profile_pic" 
        :username="props.username" 
        :totalStar="props.totalStar"
        :stageStatus="props.stageStatus"
    />


    <Pattern
        v-if="props.stageName === 'pattern'" 
        :profile_pic="props.profile_pic" 
        :username="props.username" 
        :totalStar="props.totalStar"
        :stageStatus="props.stageStatus"
    />



</template>


<script setup>
    import TwoDShapesStage from '../geometry-measurement/stage1/Index.vue';
    import TimeHour from '../geometry-measurement/stage2/Index.vue';
    import Pattern from '../geometry-measurement/stage3/Index.vue';

    import { defineProps } from 'vue';

    const props = defineProps({
        stageName: String,
        stageStatus: String,
        username: String,
        profile_pic: String,
        totalStar: Number
    });

    console.log("Profile pic geometry: ", props.profile_pic);

</script>