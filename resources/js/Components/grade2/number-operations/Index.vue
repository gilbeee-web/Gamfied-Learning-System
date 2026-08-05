<template>


    <Multiplication
        v-if="props.stageName === 'multiplication_intro'" 
        :stageStatus="props.stageStatus"
        :profile_pic="props.profile_pic" 
        :username="props.username" 
        :totalStar="props.totalStar"
    />


    <Division
        v-else-if="props.stageName === 'division_intro'" 
        :stageStatus="props.stageStatus"
        :profile_pic="props.profile_pic" 
        :username="props.username" 
        :totalStar="props.totalStar"
    />




</template>

<script setup>

    import Multiplication from '../number-operations/stage1/Index.vue';
    import Division from '../number-operations/stage2/Index.vue';
    import { defineProps } from 'vue';

    const props = defineProps({
        stageName: String,
        stageStatus: String,
        username: String,
        profile_pic: String,
        totalStar: Number
    });

    
</script>