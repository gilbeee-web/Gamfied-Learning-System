<template>
    <div class="fixed inset-0 bg-[rgba(0,0,0,0.5)] z-50 w-full h-full flex overflow-y-auto items-center justify-center">
        <div class="relative">
            <img :src="container" alt="" class="w-70 lg:w-140 h-auto">
            
            <div class="absolute inset-0 flex flex-col gap-y-3 lg:gap-y-10 justify-center items-center">

                <div class="flex flex-col gap-y-3 lg:gap-y-5 items-center justify-center mt-15 lg:mt-20">
                    <div>
                        <img 
                            :src="npc" 
                            alt="NPC Display" 
                            class="object-contain w-20 lg:w-50 h-auto"
                        >
                    </div>

                    <p class="max-w-[150px] lg:max-w-[250px] font-bold text-white lg:text-3xl text-center">
                        {{ message }}
                    </p>
                </div>

                <button 
                    class="cursor-pointer transition-transform duration-200 hover:scale-110"
                    @click="handleAction()"
                >
                    <img :src="continue_btn" alt="Replay Btn" class="object-contain w-40 lg:w-80 h-auto">
                </button>
            </div>
        </div>
    </div>
</template>

<script setup>

    import { defineEmits, onMounted,ref } from 'vue';

    const continue_btn = "/images/common/buttons/continue-btn.png";
    


    const props = defineProps({
        stage_part: String,
        npc_display: String,
    });


    const emit = defineEmits(['clickNextStagePart']);


    const handleAction = () => {
        emit('clickNextStagePart');
    }


    const levelComplete_audio = '/audio/common/stage-complete.mp3';
    const npc = ref("");
    const message = ref("");
    const container = ref("");

    onMounted(()=> {
        
        console.log("Next stage part modal appear");

        if(props.npc_display){
            npc.value = props.npc_display;
        }else{
            npc.value = "/images/common/npc/joseph-explaining.png"
        }

        if(props.stage_part === 'instruction'){
            console.log("Instruction")
            message.value = "Are you ready for the activity?";
            container.value = "/images/common/container/tutorial-complete-container.png";
        }else{
            console.log("Activity")
            message.value = "Are you ready for the aseessment?";
            container.value = "/images/common/container/activity-complete-container.png";
        }

        const audio = new Audio(levelComplete_audio);
        audio.volume = 1.0;
        audio.play().catch(() => {});
    
    });


</script>