<template>
    <MultiplicationIntermediate
        v-if="props.stageName === 'multiplication_intermediate'" 
        :stageStatus="props.stageStatus"
        :profile_pic="props.profile_pic" 
        :username="props.username" 
        :totalStar="props.totalStar"
    />

    <Fraction
        v-if="props.stageName === 'fraction_intro'" 
        :stageStatus="props.stageStatus"
        :profile_pic="props.profile_pic" 
        :username="props.username" 
        :totalStar="props.totalStar"
    />
</template>

<script setup>

    import MultiplicationIntermediate from '../number-operations/stage1/Index.vue';
    import Fraction from '../number-operations/stage2/Index.vue';
    import { defineProps } from 'vue';

    const props = defineProps({
        stageName: String,
        stageStatus: String,
        username: String,
        profile_pic: String,
        totalStar: Number
    });


</script>