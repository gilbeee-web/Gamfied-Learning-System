<template>

    <div v-if="props.stageCategory === 'geometryMeasurement'">
         <GeometryMeasurementStages 
            :stage-name="props.stageName" 
            :stage-status="props.stageStatus"
            :username="props.username" 
            :profile_pic="props.profile_pic" 
            :totalStar="props.totalStar"
        />
    </div>
   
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

    import GeometryMeasurementStages from '../grade1/geometry-measurement/Index.vue';
    import NumberOperationStages from '../grade1/number-operations/Index.vue';
    import { defineProps } from 'vue';

    const props = defineProps({
        stageName: String,
        stageStatus: String,
        stageCategory: String,
        username: String,
        profile_pic: String,
        totalStar: Number
    });

    console.log("Grade 1 Stage Status: ", props.stageStatus);
    console.log("Grade 1 StageName: ", props.stageName);
    console.log("Grade 1 Stage category: ", props.stageCategory);
    console.log("Grade 1 profile pic: ", props.profile_pic);

</script>