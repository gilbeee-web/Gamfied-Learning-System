<template>
    <StageLayout
        :background="numberOperations_bg" 
        :avatar="props.profile_pic" :username="props.username" 
        :totalStar="props.totalStar"
        :mode="mode"
        :isInstruction="true"
        @clickMenu="handlePauseDisplay('pause')"
        @clickMode="switchMode"
    >

        <div class="absolute lg:top-[-1rem] right-5" v-if="isReadyToSkip">
            <button @click="skipInstruction" class="cursor-pointer">
                <img :src="skipBtn" alt="" class="object-contain w-10 lg:w-15 h-auto">
            </button>
        </div>

        <div class="h-full w-full flex flex-col mt-5 md:mt-5 lg:mt-10">

            <!-- Main Content -->
            <div class="flex-1 flex">

                <!-- Scene 1 -->
                <div 
                    class="flex-1 flex justify-center" 
                    v-if="currentScene === 'composing_intro' && !highlightNpc"
                >
                    
                    <div class="flex justify-center" v-if="indexController === 1">
                        <img :src="composingLogo" alt="Composing logo" class="object-contain w-95 md:w-90 lg:w-150 h-auto">
                    </div>

                    <div class="relative" v-if="indexController === 2">
                        <img :src="composing_container" alt="Composing container" class="object-contain w-90 md:w-85 lg:w-205 h-auto">

                        <div class="absolute inset-0 flex justify-center items-center pt-5 lg:pt-10" >
                            <div class="flex gap-x-20" v-if="!collided">
                                <img :src="composing_intro_examples[0]" alt="" class="object-contain w-20 lg:w-45 h-auto animate-slide-left">
                                <img :src="composing_intro_examples[1]" alt="" class="object-contain w-20 lg:w-45 h-auto animate-slide-right">
                            </div>

                            <transition name="fade">
                                <img
                                    v-if="collided"
                                    :src="composing_intro_examples[2]"
                                    alt=""
                                    class="object-contain w-20 lg:w-45 h-auto"
                                />
                            </transition>
                        </div>
                    </div>
                </div>

                <!-- Scene 2 -->
                <div 
                    class="flex-1 flex justify-center" 
                    v-if="currentScene === 'composing_examples' && !highlightNpc"
                >
                    <div v-if="currentBlock.id === 'exampleFlower'">
                            
                        <div class="relative" v-if="indexController === 1">
                            <img :src="container" alt="Container" class="object-contain w-70 md:w-65 lg:w-150 h-auto">

                            <div class="absolute inset-0 flex justify-center items-center pt-5 lg:pt-10" >
                                <img :src="composing_flowerRows" alt="Flower Rows" class="object-contain w-45 lg:w-105 h-auto">
                            </div>
                        </div>

                        <div class="flex flex-col gap-y-1" v-if="indexController === 2">

                            <div>
                                <img :src="composing_flowerRows" alt="" class="object-contain w-25 lg:w-40 h-auto">
                            </div>

                            <div class="relative">
                                <img :src="container" alt="Container" class="w-90 md:w-100 lg:w-130 h-38 md:h-33 lg:h-auto">

                                <div class="absolute top-5 left-16 lg:left-8 lg:top-20">
                                    <img :src="composing_demo[0].img[0]" alt="Number 2 with red flowers" class="object-contain w-20 lg:w-45 h-auto">
                                </div>

                                <div v-if="lineIndex === 4" class="absolute top-5 right-16 lg:right-8 lg:top-20">
                                    <img :src="composing_demo[0].img[1]" alt="Number 1 with yellow flowers" class="object-contain w-20 lg:w-45 h-auto">
                                </div>
                            </div>
                        </div>

                    </div>

                    <div v-if="currentBlock.id === 'numberBonds_intro'" class="flex justify-center items-center">
                        <div class="flex justify-center items-center" v-if="indexController === 1">
                            <div>
                                <img :src="numberBonds_logo" alt="" class="object-contain w-90 lg:w-150 h-auto">
                            </div>
                        </div>

                        <div v-if="indexController === 2">
                            <div class="relative">
                                <img :src="numberBonds_container" alt="Container" class="w-65 lg:w-130 lg:h-auto">

                                <div class="absolute flex inset-0 items-center justify-center pt-5 md:pt-10 lg:pt-15">
                                    <img :src="numberBonds_empty" alt="Number 2 with red flowers" class="object-contain w-35 lg:w-70 h-auto">
                                </div>
                            </div>
                        </div>
                    </div>
                   


                    <div class="relative" v-if="currentBlock.id === 'numberBonds_flowers'">
                        <img :src="container" alt="Container" class="w-65 lg:w-150 h-auto">

                        <div class="absolute flex inset-0 items-center left-3">
                            <img :src="composing_demo[1].img[indexController]" alt="" class="object-contain w-40 lg:w-90 h-auto">
                        </div>


                        <div class="absolute top-5 lg:top-10 right-3 lg:right-5">
                            <img 
                                :src="composing_demo[1].equation_img[equationIndex]" 
                                alt="Addition sentence container" 
                                class="object-contain w-30 lg:w-60 h-auto"
                                :class="{ 'animate-zoom': equationIndex === 3 }"
                            >
                        </div>
                    </div>


                    <div v-if="currentBlock.id === 'exampleDonuts'">
                            
                        <div class="relative" v-if="indexController === 1">
                            <img :src="container" alt="Container" class="object-contain w-65 lg:w-150 h-auto">

                            <div class="absolute inset-0 flex justify-center items-center pt-5 lg:pt-10" >
                                <img :src="composing_donutRows" alt="Donut Rows" class="object-contain w-55 md:w-55 lg:w-105 h-auto">
                            </div>
                        </div>

                        <div class="flex flex-col gap-y-1" v-if="indexController === 2">

                            <div>
                                <img :src="composing_donutRows" alt="" class="object-contain w-30 lg:w-60 h-auto">
                            </div>

                            <div class="relative">
                                <img :src="container" alt="Container" class="w-100 lg:w-130 h-35 lg:h-auto">

                                <div class="absolute top-5 left-16 lg:left-8 lg:top-20">
                                    <img :src="composing_demo[2].img[0]" alt="Number 3 with red flowers" class="object-contain w-25 lg:w-45 h-auto">
                                </div>

                                <div v-if="lineIndex === 4" class="absolute top-5 right-16 lg:right-8 lg:top-20">
                                    <img :src="composing_demo[2].img[1]" alt="Number 2 with yellow flowers" class="object-contain w-25 lg:w-45 h-auto">
                                </div>
                            </div>
                        </div>
                    </div>


                    <div class="relative" v-if="currentBlock.id === 'numberBonds_donuts'">
                        <img :src="container" alt="Container" class="w-65 lg:w-150 h-auto">

                        <div class="absolute flex inset-0 items-center left-3">
                            <img :src="composing_demo[3].img[indexController]" alt="" class="object-contain w-40 lg:w-90 h-auto">
                        </div>


                        <div class="absolute top-5 lg:top-10 right-3 lg:right-5">
                            <img 
                                :src="composing_demo[3].equation_img[equationIndex]" 
                                alt="Addition sentence container" 
                                class="object-contain w-30 lg:w-60 h-auto"
                                :class="{ 'animate-zoom': equationIndex === 3 }"
                            >
                        </div>
                    </div>

                </div>


                <!-- Scene 3 -->
                <div 
                    class="flex-1 flex justify-center" 
                    v-if="currentScene === 'decomposing' && !highlightNpc"
                >

                    <div class="flex justify-center" v-if="currentBlock.id ==='intro'">
                        <img :src="decomposingLogo" alt="Composing logo" class="object-contain w-90 lg:w-150 h-auto">
                    </div>



                    <div class="flex justify-center items-center" v-if="currentBlock.id === 'example_intro'">
                        
                        <div v-if="indexController === 1">
                            <img :src="decompose_twelve_container" alt="Container" class="w-90 lg:w-190 lg:h-auto">
                        </div>
            
                        <div v-if="indexController === 2">
                            <div class="relative">
                                <img :src="decompose_twelve_container" alt="Container" class="w-90 lg:w-190 lg:h-auto">

                                <div class="absolute flex inset-0 items-center justify-center pt-10 lg:pt-20">
                                    <img :src="decompose_appleRow" alt="Apple Rows" class="object-contain w-55 lg:w-105 h-auto">
                                </div>
                            </div>
                        </div>
                    </div>

                    <div class="relative" v-if="currentBlock.id === 'example_numberBonds'">
                        <img :src="container" alt="Container" class="w-65 lg:w-150 h-auto">


                        <div class="absolute top-[-1.5rem] lg:top-[-2.5rem] left-[-1rem] lg:left-[-2rem]">
                            <img :src="decompose_appleRow" alt="Apple Rows" class="object-contain w-35 lg:w-90 h-auto">
                        </div>

                        <div class="absolute bottom-5 lg:bottom-10 left-3">
                            <img :src="decomposing_demo[0].img[indexController]" alt="" class="object-contain w-40 lg:w-80 h-auto">
                        </div>

                        <div class="absolute top-10 lg:top-20 right-2 lg:right-5">
                            <img 
                                :src="decomposing_demo[0].equation_img[equationIndex]" 
                                alt="Addition sentence container" 
                                class="object-contain w-30 lg:w-60 h-auto"
                                :class="{ 'animate-zoom': equationIndex === 3 }"
                            >
                        </div>
                    </div>
                </div>


                <!-- Scene 4 -->
                <div 
                    class="flex-1 flex" 
                    v-if="currentScene === 'making10_strategy' && !highlightNpc"
                >

                    <div class="w-full flex justify-center items-center" v-if="lineIndex === 1">
                        <img 
                            :src="makingTen_demo[0].img[0]" 
                            alt="" 
                            class="object-contain w-40 lg:w-95 h-auto"
                        >
                    </div>

                    <div class="w-full flex justify-center gap-x-3" v-else>
                        <div>
                            <img 
                                :key="equationIndex"
                                :src="makingTen_demo[indexController].img[0]" 
                                alt="" 
                                class="object-contain w-40 lg:w-95 h-auto"
                                :class="{ 'animate-zoom': equationIndex === 2}"
                            >
                        </div>

                        <div class="flex flex-col gap-y-2 items-center">
                            <div>
                                <img 
                                    :key="equationIndex"
                                    :src="makingTen_demo[indexController].img[1]" 
                                    alt="" 
                                    class="object-contain w-40 lg:w-95 h-auto"
                                    :class="{ 'animate-zoom': equationIndex === 0 || equationIndex === 1 || equationIndex === 3 }"
                                >
                            </div>

                            <div>
                                <img 
                                    :key="equationIndex"
                                    :src="makingTen_equation[equationIndex]" 
                                    alt="" 
                                    class="object-contain w-35 md:w-45 lg:w-75 h-auto"
                                    :class="{ 'animate-zoom': equationIndex === 4 || equationIndex === 5 }"
                                >
                            </div>
                        </div>
                    </div>
                </div>

                





                <!-- NPC positions -->
                <div class="flex justify-end mr-3 lg:mr-5" v-if="!highlightNpc"> 
                    <img :src="npc_ana_speaking" alt="NPC" class="object-contain w-43 md:w-41 lg:w-93 h-auto" v-if="isSpeaking"/>
                    <img :src="npc_ana" alt="NPC" class="object-contain w-43 md:w-41 lg:w-93 tab:w-112 lg:w-93 h-auto" v-else/>
                </div>

                <div class="w-full flex justify-center mr-3 lg:mr-5" v-else>
                    <img :src="npc_ana_speaking" alt="NPC" class="object-contain w-43 md:w-41 lg:w-93 h-auto" v-if="isSpeaking"/>
                    <img :src="npc_ana" alt="NPC" class="object-contain w-43 md:w-41 tab:w-112 lg:w-93 h-auto" v-else/>
                </div>

            </div>

            <!-- Chat bar: sticks to bottom of viewport when scrolling -->
            <div class="shrink-0">
                <DialogueContainer :dialogue="text" :isInstruction="true" @clickNext="onNext" @clickReplay="replayLine"/>
            </div>
        </div>

        <div class="absolute top-5 w-full h-full flex justify-center items-center" v-if="isPauseStage">
            <PauseContainer 
                @clickResume="handlePauseDisplay('resume')" 
                @clickExit="exit"
                @update:sfxVolume="setSfxVolume"
                :sfx-vol="currentSfxVol"
                :isMute="isMute"
                @toggleMute="toggleMuteBgm"
            />
        </div>

        <div v-if="isLoading">
            <LoadingContainer :status="loadingStatus" />
        </div>

        <div v-if="isStagePartComplete">
            <NextStagePartModal :npc_display="npc_ana" :stage_part="'instruction'" @clickNextStagePart="handleNextStagePart"/>
        </div>

    </StageLayout>
</template>

<script setup>
    import { computed, onMounted, ref, watch,nextTick } from 'vue';
    import StageLayout from '../../../../Layouts/StageLayout.vue';
    import DialogueContainer from '../../../container/DialogueContainer.vue';
    import useStageForm from '../../../../Composables/useStageForm';
    import { useScriptNavigator } from '../../../../Composables/useScriptNavigator';
    import { useAudioPlayer } from '../../../../Composables/useAudioPlayer';
    import { useTypewriter } from '../../../../Composables/useTypeWriter';
    import { useLineAwait } from '../../../../Composables/useLineAwait';
    import PauseContainer from '../../../container/PauseContainer.vue';
    import LoadingContainer from '../../../container/LoadingContainer.vue';
    import { useI18n } from 'vue-i18n';
    import { router } from '@inertiajs/vue3';
    import { route } from 'ziggy-js';
    import Swal from 'sweetalert2';
    import NextStagePartModal from '../../../container/NextStagePartModal.vue';



    const props = defineProps({
        isInstructionEnd: {type: Boolean, default: false},
        profile_pic: String,
        username: String,
        totalStar: Number,
        stageStatus: String
    });


    const numberOperations_bg = '/images/common/backgrounds/number-operations-bg.png';
    const npc_ana = '/images/common/npc/ana-explaining.png';
    const npc_ana_speaking = '/images/common/npc/ana-gif.gif';
    const skipBtn = '/images/common/buttons/nextStageBtn.png';
    const container = '/images/common/container/demo-container.png';

    const composingLogo = '/images/grade1/lessons/numberOperations/addition/composing_intro/composing_logo.png';
    const decomposingLogo = '/images/grade1/lessons/numberOperations/addition/decomposing/decomposing_logo.png';
    const numberBonds_logo = '/images/grade1/lessons/numberOperations/addition/composing_examples/numberBonds_logo.png';
    
    const composing_container = '/images/grade1/lessons/numberOperations/addition/composing_intro/composing_container.png';
    const decompose_twelve_container = '/images/grade1/lessons/numberOperations/addition/decomposing/decompose_12Container.png';
    const numberBonds_container = '/images/grade1/lessons/numberOperations/addition/composing_examples/numberBonds_container.png';
    const additionSentence_container = '/images/grade1/lessons/numberOperations/addition/addition_sentence_container.png';

    const composing_flowerRows = '/images/grade1/lessons/numberOperations/addition/composing_examples/composing_row_flowers_demo.png';
    const composing_donutRows = '/images/grade1/lessons/numberOperations/addition/composing_examples/composing_row_donuts_demo.png';
    const decompose_appleRow = '/images/grade1/lessons/numberOperations/addition/decomposing/decomposing_apple_rows.png';
    const numberBonds_empty = '/images/grade1/lessons/numberOperations/addition/composing_examples/numberBonds_empty.png';

    const composing_demo = [
        {
            id: "flowersExample",
            img: [
                '/images/grade1/lessons/numberOperations/addition/composing_examples/composing_2flowers_demo.png',
                '/images/grade1/lessons/numberOperations/addition/composing_examples/composing_1flowers_demo.png'
            ],
            equation_img: []
        },
        {
            id: "numberBonds_flowersExample",
            img: [
                '/images/grade1/lessons/numberOperations/addition/composing_examples/numberBonds_flowers1.png',
                '/images/grade1/lessons/numberOperations/addition/composing_examples/numberBonds_flowers2.png',
                '/images/grade1/lessons/numberOperations/addition/composing_examples/numberBonds_flowers3.png'
            ],
            equation_img: [
                '/images/grade1/lessons/numberOperations/addition/composing_examples/composingFlowers_equation1.png',
                '/images/grade1/lessons/numberOperations/addition/composing_examples/composingFlowers_equation2.png',
                '/images/grade1/lessons/numberOperations/addition/composing_examples/composingFlowers_equation3.png',
                '/images/grade1/lessons/numberOperations/addition/composing_examples/composingFlowers_equation4.png',
            ]
        },
        {
            id: "donutsExample",
            img: [
                '/images/grade1/lessons/numberOperations/addition/composing_examples/composing_3donuts_demo.png',
                '/images/grade1/lessons/numberOperations/addition/composing_examples/composing_2donuts_demo.png'
            ],
            equation_img: []
        },

        {
            id: "numberBonds_donutsExample",
            img: [
                '/images/grade1/lessons/numberOperations/addition/composing_examples/numberBonds_donuts1.png',
                '/images/grade1/lessons/numberOperations/addition/composing_examples/numberBonds_donuts2.png',
                '/images/grade1/lessons/numberOperations/addition/composing_examples/numberBonds_donuts3.png'
            ],
            equation_img: [
                '/images/grade1/lessons/numberOperations/addition/composing_examples/composingDonuts_equation1.png',
                '/images/grade1/lessons/numberOperations/addition/composing_examples/composingDonuts_equation2.png',
                '/images/grade1/lessons/numberOperations/addition/composing_examples/composingDonuts_equation3.png',
                '/images/grade1/lessons/numberOperations/addition/composing_examples/composingDonuts_equation4.png',
            ]
        }
    ];

    const composing_intro_examples = [
        '/images/grade1/lessons/numberOperations/addition/composing_intro/composing_intro_exampleNum1.png',
        '/images/grade1/lessons/numberOperations/addition/composing_intro/composing_intro_exampleNum2.png',
        '/images/grade1/lessons/numberOperations/addition/composing_intro/composing_intro_exampleNum3.png',
    ];


    
    const decomposing_demo = [
        {
            id:"decomposing_appleExample",
            img: [
                '/images/grade1/lessons/numberOperations/addition/decomposing/decomposing_apple_numberBonds1.png',
                '/images/grade1/lessons/numberOperations/addition/decomposing/decomposing_apple_numberBonds2.png',
                '/images/grade1/lessons/numberOperations/addition/decomposing/decomposing_apple_numberBonds2.png',
            ],
            equation_img: [
                '/images/grade1/lessons/numberOperations/addition/decomposing/decomposing_apples_equation1.png',
                '/images/grade1/lessons/numberOperations/addition/decomposing/decomposing_apples_equation2.png',
                '/images/grade1/lessons/numberOperations/addition/decomposing/decomposing_apples_equation3.png',
                '/images/grade1/lessons/numberOperations/addition/decomposing/decomposing_apples_equation4.png'
            ]
        }
    ];

    const makingTen_equation = [
        '/images/grade1/lessons/numberOperations/addition/making10/making10_equation1_demo.png',
        '/images/grade1/lessons/numberOperations/addition/making10/making10_equation2_demo.png',
        '/images/grade1/lessons/numberOperations/addition/making10/making10_equation3_demo.png',
        '/images/grade1/lessons/numberOperations/addition/making10/making10_equation4_demo.png',
        '/images/grade1/lessons/numberOperations/addition/making10/making10_equation5_demo.png',
        '/images/grade1/lessons/numberOperations/addition/making10/making10_equation6_demo.png'
    ];


    const makingTen_demo = [
        {
            id: "EightPlusFive",
            img: [
                '/images/grade1/lessons/numberOperations/addition/making10/making10_8plates_demo.png',
                '/images/grade1/lessons/numberOperations/addition/making10/making10_5plates_demo.png',
            ]
        },
        {
            id: "EightPlusTwo",
            img: [
                '/images/grade1/lessons/numberOperations/addition/making10/making10_8plates_2missing_demo.png',
                '/images/grade1/lessons/numberOperations/addition/making10/making10_5plates_demo.png',
            ]
        },
        {
            id: "TenPlusThree",
            img: [
                '/images/grade1/lessons/numberOperations/addition/making10/making10_10plates_demo.png',
                '/images/grade1/lessons/numberOperations/addition/making10/making10_3plates_2missing_demo.png',
            ]
        }
    ]




    const emit = defineEmits(['updateisIntructionEnd', 'skipInstruction']);

    const isPauseStage = ref(false);
    const lesson_id = 4;
    const star_earned = 0;
    const status = ref("instruction_start");
    const {saveLessonProgress, getInstructionProgress, saveInstructionProgress} = useStageForm();

    const { t,tm,te } = useI18n();
    const SCRIPT_KEY = 'grade1.numberOperation.stage1';
    const script = tm(SCRIPT_KEY);

    console.log("script: ", script);

    // Define global scene order 
    const sceneOrder = ['intro','composing_intro','composing_examples','decomposing', 'making10_strategy'];

    const { 
        // state
        sceneIndex, blockIndex, lineIndex,
        currentScene, currentBlock, currentLine, lines, blocks,
        
        //actions
        next, resetScene 
    } = useScriptNavigator(script, sceneOrder);

    const { text, isTyping, isPaused, speed, play, pause, resume, skip, setSpeed } = useTypewriter(120); // typing effect
    const { load, playAudio, stopAudio,pauseAudio, isPlaying, onEndedOnce, audioEl,checkAudioEnd, isAudioEnded, currentSrc, setVolume } = useAudioPlayer();


    const isSpeaking = ref(false);

    watch(
        [isTyping, isPlaying, isPauseStage],
        ([typing, playing, paused]) => {
            if (paused) {
                // When the stage is paused, force isSpeaking to false
                isSpeaking.value = false;
            } 
            else if (typing || playing) {
                // If either typing or audio is active, mark as speaking
                isSpeaking.value = true;
            } 
            else {
                // Otherwise, both typing and playing are inactive
                isSpeaking.value = false;
            }
        },
        { immediate: true }
    ); 
    

    const currentSfxVol = ref(100);
    function setSfxVolume(sfxVol)
    {
        currentSfxVol.value = sfxVol;
        setVolume(currentSfxVol.value);

        console.log("SFX VOL: ", currentSfxVol.value);
    }

    const isMute = ref(false);
    const toggleMuteBgm = () => {
        isMute.value = !isMute.value;
        window.bgm.muted = isMute.value;
    };
    

    const isStagePartComplete = ref(false);

    //function to save progress
    async function updateStage(){
        //saving progress
        if(props.stageStatus !== 'completed' && props.stageStatus !== 'instruction_done' && props.stageStatus !== 'interactivity_done'){
           
            status.value = "instruction_done";
            isLoading.value = true;
            loadingStatus.value = "Saving progress";
            console.log("Saving Student Progress...");

            try{
                await saveLessonProgress(lesson_id, star_earned, status.value);
            }catch(error){
                console.error("Error saving lesson progress:", error);
            }finally{
                isLoading.value = false;
                loadingStatus.value = "Exiting";
            }
        }
        console.log("END of The Instruction!");

        //so dito ako mag papakita ng confirmation, then if confirm saka ieemit
        isStagePartComplete.value = true;
        // emit('updateisIntructionEnd'); 
    }

    function handleNextStagePart() {
        isStagePartComplete.value = false;

        emit('updateisIntructionEnd');
    }


    const mode = ref('reading');
    async function switchMode(newMode) {

        if(newMode === mode.value){
            return;
        }

        autoRunId.value++;
        cancelPendingAuto?.();

        if(newMode === 'reading'){
            mode.value = 'reading';
            setSpeed(120);
            pauseAudio?.();
            return;
        }

        mode.value = 'auto';
        setSpeed(60);
        if (isPauseStage.value || !currentLine.value){
            return;
        }

        if(!isTyping.value && isAudioEnded){
            const {advanced} =  next(); // move to the next line

            if(!advanced){
                await updateStage();
            }
            return;
        }else{
            if(currentAudio.value !== currentSrc.value){
                load(currentAudio.value);
                await nextTick(); 
            }

            playAudio?.();
        }

        const token = ++autoRunId.value;
        startAutoAdvance(token);

    }

    async function replayLine() {
        autoRunId.value++;
        cancelPendingAuto?.();


        
        play(currentText.value);
        runCues();


        if(currentAudio.value && mode.value === 'auto'){
            if(currentSrc.value !== currentAudio.value){
                load(currentAudio.value);
                await nextTick();
            }

            stopAudio();
            try{
                await playAudio();
            }catch(error){
                console.log("Error playing replay line");
            }
        }

        if(mode.value === 'auto' && !isPauseStage.value){
            const token = ++autoRunId.value;
            startAutoAdvance(token);
        }

    }



    const lineObject = computed(() => {
        const raw = currentLine.value;

        // if string just return the plain string without audio
        if (typeof raw === 'string') {
            return { text: raw, audio: null };
        }
        
        //if object return the text and audio 
        if (raw && typeof raw === 'object') {
            return {
            text: raw.text || '',
            audio: raw.audio || null
            };
        }

        //else return empty and null value
        return { text: '', audio: null };
    });

    const currentText  = computed(() => lineObject.value.text);
    const currentAudio = computed(() => lineObject.value.audio);

    const { waitForLineEnd, cancelPendingAuto } = 
        useLineAwait({ isTyping, currentAudio, isPlaying }, { onEndedOnce,safetyTimeoutMs: 1500 });



    const autoAdvanceTimeout = ref(null); // for the 3-second delay
    function cancelPendingAutoAdvance() {
        // cancel the waiting cleanup
        cancelPendingAuto?.();

        // cancel the timeout
        if (autoAdvanceTimeout.value) {
            clearTimeout(autoAdvanceTimeout.value);
            autoAdvanceTimeout.value = null;
        }
    }




    const highlightNpc = ref(false); 
    const indexController = ref(null);

    const equationIndex = ref(null); //variable for making10_strategy scene
    const collided = ref(false); //variable in collision animation 

    //visual cues like a scene pattern or controller
    function runCues() {
        const currScene = currentScene.value;
        const currBlock = currentBlock.value?.id ?? 'default';
        const li = lineIndex.value;

        // reset defaults
        highlightNpc.value = false;
        indexController.value = 0;
        collided.value = false;

        if(currScene === 'intro'){
            highlightNpc.value = true;
        }

        if(currScene === 'composing_intro'){
          if(li === 0){
            indexController.value = 1;
          }else if(li === 1){
            indexController.value = 2;
            setTimeout(() => {
                collided.value = true
            }, 2000); 
          }
        }

        if(currScene === 'composing_examples'){
            if(currBlock === 'exampleFlower'){
                if(li === 0){
                    highlightNpc.value = true;
                }else if(li === 1){
                    indexController.value = 1;
                }else if(li <= 4){
                    indexController.value = 2;
                }
            }

            if(currBlock === 'numberBonds_intro'){
                 if(li === 0){
                    indexController.value = 1
                }else if(li === 1){
                    indexController.value = 2;
                }
            }

            if(currBlock === 'numberBonds_flowers'){

                if(li === 3){
                    console.log("line Index 3");
                    indexController.value = 2;
                    equationIndex.value = 3;
                }else{
                    console.log("line Index: ", li);
                    equationIndex.value = li;
                    indexController.value = li;
                }
            }

            if(currBlock === 'exampleDonuts'){
                if(li === 0){
                    highlightNpc.value = true;
                }else if(li === 1){
                    indexController.value = 1;
                }else if(li <= 4){
                    indexController.value = 2;
                }
            }

            if(currBlock === 'numberBonds_donuts'){

                if(li === 3){
                    indexController.value = 2;
                    equationIndex.value = 3;
                }else{
                    equationIndex.value = li;
                    indexController.value = li;
                }

            }

        }


        if(currScene === 'decomposing'){
            if(currBlock === 'intro'){
                if(li === 0){
                    highlightNpc.value = true;
                }
            }

            if(currBlock === 'example_intro'){
                if(li === 0){
                    indexController.value = 1;
                }else if(li === 1){
                    indexController.value = 2;
                }
            }


            if(currBlock === 'example_numberBonds'){
                if(li === 3){
                    indexController.value = 2;
                    equationIndex.value = 3;
                }else{
                    equationIndex.value = li;
                    indexController.value = li;
                }
            }
        }


        if(currScene === 'making10_strategy'){
            if(li === 0){
                highlightNpc.value = true;
            }else if(li === 2){
                indexController.value = 0; // second
                equationIndex.value = 0;
            }else if(li === 3){
                indexController.value = 1; // second
                equationIndex.value = 1;
            }else if(li === 4){
                indexController.value = 2; // first image
                equationIndex.value = 2;
            }else if(li === 5){
                indexController.value = 2; //second image
                equationIndex.value = 3;
            }else if(li === 6){
                indexController.value = 2; //equatrion
                equationIndex.value = 4;
            }else if(li === 7){
                equationIndex.value = 5;
            }
        }





        // console.log("Current Scene: ", currScene);
        // console.log("Current Block: ", currBlock);
        console.log("Equation index: ", equationIndex.value);
        
    }



    function speak() {

        const line = currentText.value;
        const lineAudio = currentAudio.value;

        if (!line){
            stopAudio();
            return;
        }
          
        if(lineAudio && mode.value === 'auto'){
            load?.(lineAudio);
            playAudio?.();
        }else{
            stopAudio?.();
        }

        
        play(line); // from useTypewriter
       

        runCues();                        // update visuals for this (scene, block, line)
    }


    const autoRunId = ref(0); // variable to avoid double advance
    async function startAutoAdvance(myToken = ++autoRunId.value) { // function that sets the automatic mode like setting the next line to follow the previous immediately
        if(mode.value !== 'auto' || isPauseStage.value){
            return;
        }

        cancelPendingAutoAdvance(); // reset the pending

        await waitForLineEnd();

        //stop if anything changes (pause/next/etc.)
        if(myToken !== autoRunId.value || isPauseStage.value || mode.value !== 'auto'){
            return;
        }


        autoAdvanceTimeout.value = setTimeout(async ()=>{
            autoAdvanceTimeout.value = null
            if(!isPauseStage.value){
                const {advanced} = next();
                if(!advanced){
                    await updateStage();
                }
            }
            
        }, 3000);
        
    }


    watch([sceneIndex, blockIndex, lineIndex], async () => {
        speak();  // if any index changes, re-speak and re-run cues

        if(mode.value === 'auto' && !isPauseStage.value){
            setSpeed(60);
            const token = ++autoRunId.value;
            startAutoAdvance(token);
        }else{
            setSpeed(120);
            autoRunId.value++; // invalidate any pending waits
            cancelPendingAuto();
        }

    });



    async function onNext() {

        // if next and the mode is auto, next agad na line not double click
        if (mode.value === 'auto') {

            autoRunId.value++;  // invalidate any pending auto-advance
            cancelPendingAutoAdvance();

            if(isTyping.value){
                skip();
            }

            stopAudio?.();      // stop current audio right away

            const {advanced} =  next(); // move to the next line

            if(!advanced){
                await updateStage();
            }
            return;
        }

        if(isTyping.value){
            skip();
            stopAudio?.();
            return;
        }

        const {advanced} =  next(); // move to the next line
        if(!advanced){
            await updateStage();
        }
        
    }


    const handlePauseDisplay = (action) => {
        if(action === 'pause'){
            
            isPauseStage.value = true;

            // Invalidate any pending auto-advance BEFORE pausing audio
            autoRunId.value++;
            cancelPendingAuto(); // remove listeners if you saved one
            
            pause();
            pauseAudio();
           
            return;

        }else if(action === 'resume'){
            isPauseStage.value = false;
            window.bgm.volume = 0.1;

            if(isTyping.value){
                resume();
            }

        
            //check if the end of not or end of the audio to resume playing
            if(currentAudio.value && mode.value !== 'reading'){
                const el = audioEl?.value;
                if (!checkAudioEnd(el)) {
                    if (!isPlaying.value){
                        playAudio();
                    } 
                }
            }else{
                pauseAudio();
            }


            if(mode.value === 'auto'){
                const token = ++autoRunId.value;

                startAutoAdvance(token);
            }

        }
    }

    const isLoading = ref(false);
    const loadingStatus = ref("Exiting");

    const exitIcon = '/images/common/npc/exit-icon.png';
    const exit = async () => {


        const result = await Swal.fire({
            title: 'Exit the Game?',
            text: "Are you sure you want to leave now?",
            imageUrl: `${exitIcon}`,
            imageWidth: 150,
            imageHeight: 100,
            imageAlt: 'Exit game icon',
            showCancelButton: true,
            confirmButtonColor: '#ef4444',  // red for "exit"
            cancelButtonColor: '#6b7280',   // gray for "cancel"
            confirmButtonText: 'Yes, exit game',
            cancelButtonText: 'Stay',
        });

        if (!result.isConfirmed) {
            return;
        }

        isLoading.value = true;

        if(props.stageStatus !== 'completed' && props.stageStatus !== 'instruction_done' && props.stageStatus !== 'interactivity_done'){
            
            console.log("Saving Student Progress...");

            try{
                await saveInstructionProgress(lesson_id,sceneIndex.value,blockIndex.value, lineIndex.value);
            }catch(error){
                console.error("Error saving instruction progress:", error);
            }
        }
        
        setTimeout(()=>{
            isLoading.value = false;
            router.visit(route('student.index'));
        }, 3000);
    }
    
    
    const currentPage = 'instruction';
    const skipInstruction = () => {
        emit('skipInstruction', currentPage);
    }


    const isReadyToSkip = ref(false);
    onMounted( async () => {

        console.log("Eto na nga");

        window.bgm.volume = 0.1;
        
        if(props.stageStatus === 'instruction_done' || props.stageStatus === 'completed' || props.stageStatus === 'interactivity_done'){
            isReadyToSkip.value = true;
        }

        if(props.stageStatus !== 'instruction_done' && props.stageStatus !== 'completed' && props.stageStatus !== 'interactivity_done'){
            const progress = await getInstructionProgress(lesson_id);

            if(progress && progress.line_index !== undefined){
                lineIndex.value = progress.line_index;
                sceneIndex.value = progress.scene_index;
                blockIndex.value = progress.block_index;
            }
        }

        console.log("Stage Status: ", props.stageStatus);
        
        // startAuto();
        speak(); 
       
    });




</script>
<style scoped>

@keyframes zoomInOut {
  0%, 100% {
    transform: scale(1);
  }
  50% {
    transform: scale(1.15);
  }
}

.animate-zoom {
  animation: zoomInOut 0.8s ease-in-out 2;
}


@keyframes slide-left {
  0% {
    transform: translateX(0);
  }
  100% {
    transform: translateX(85px); /* move toward center */
  }
}

@keyframes slide-right {
  0% {
    transform: translateX(0);
  }
  100% {
    transform: translateX(-85px); /* move toward center */
  }
}

.animate-slide-left {
  animation: slide-left 2s ease-in-out forwards;
}

.animate-slide-right {
  animation: slide-right 2s ease-in-out forwards;
}

.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.5s;
}
.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}



</style>