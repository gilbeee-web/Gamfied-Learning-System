<template>
    <Addition 
        v-if="props.stageName === 'addition-up-to-twenty'" 
        :stageStatus="props.stageStatus"
        :profile_pic="props.profile_pic" 
        :username="props.username" 
        :totalStar="props.totalStar"
    />


    <PlaceValue
        v-else-if="props.stageName === 'place-value-to-tens'" 
        :stageStatus="props.stageStatus"
        :profile_pic="props.profile_pic" 
        :username="props.username" 
        :totalStar="props.totalStar"
    />

    <Subtraction
        v-else-if="props.stageName === 'subtraction-up-to-twenty'" 
        :stageStatus="props.stageStatus"
        :profile_pic="props.profile_pic" 
        :username="props.username" 
        :totalStar="props.totalStar"
    />

    



</template>

<script setup>

    import Addition from '../number-operations/stage1/Index.vue';
    import PlaceValue from '../number-operations/stage2/Index.vue';
    import Subtraction from '../number-operations/stage3/Index.vue';


    
    import { defineProps } from 'vue';

    const props = defineProps({
        stageName: String,
        stageStatus: String,
        username: String,
        profile_pic: String,
        totalStar: Number
    });


    console.log("Number operation profile pic: ", props.profile_pic)

</script>