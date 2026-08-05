<template>
    <StageLayout 
        :background="geometryMeasurement_bg" 
        :avatar="props.profile_pic" 
        :username="props.username" 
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

        
      <div class="h-full w-full flex flex-col mt-5 md:mt-5 lg:mt-10 tab:mt-[8%]">
        
        <!-- Main content fills the rest and can scroll -->
        <div class="flex-1 flex">

            <!-- Content NPC describing -->

            <!-- Scene 1 -->
           <div 
                class="flex-1 flex justify-center" 
                v-if="currentScene === 'intro' && !highlightNpc"
            >
                <div class="w-full flex justify-center">
                    <img :src="twoDshapesLogo" alt="" class="object-contain w-80 md:w-75 lg:w-150 h-auto">
                </div>
            </div>

            <!-- Scene 2 -->
            <div 
                class="flex-1 flex justify-center" 
                v-if="currentScene === 'shapesExample' && !highlightNpc"
            >   
                
                <div class="w-full flex justify-center items-center">

                    <div class="relative">
                        <img :src="container" alt="" class="object-contain w-70 md:w-60 lg:w-148 h-auto">

                        <div class="absolute inset-0 flex justify-center items-center gap-x-5 lg:gap-x-10">
                            <div 
                                class="flex flex-col items-center" 
                                v-for="(shape, i) in shapes" 
                                :key="i" 
                                :class="{ 'animate-bounce': activeShapeIndex === i }"
                            >
                            <img 
                                :src="shape.img" alt="Shape" 
                                class="object-contain w-15 md:w-12 lg:w-40 h-auto"
                            >

                            <span 
                                class="text-[14px] lg:text-[30px] font-extrabold"
                                :style="{color: shape.color, WebkitTextStroke: '1px black'}"
                                v-if="saveLanguage === 'en-US'"
                            >
                                {{ shape.text }}
                            </span>

                            <span 
                                class="text-[14px] lg:text-[30px] font-extrabold"
                                :style="{color: shape.color, WebkitTextStroke: '1px black'}"
                                v-else
                            >
                                {{ shape.text_fil }}
                            </span>

                        </div>
                        </div>

                    </div>

                    
                    
                </div>
            </div>

            <!-- Scene 3 -->
            <div 
                class=" flex-1 flex justify-center" 
                v-if="currentScene === 'triangle' && !highlightNpc"
            >

                <div class="w-full flex justify-center items-center " v-if="currentBlock.id === 'intro'">

                    <div class="relative">
                        <img :src="container" alt="" class="object-contain w-65 md:w-60 lg:w-148 h-auto">

                        <div class="absolute inset-0 flex flex-col justify-center items-center gap-y-2 lg:gap-y-3">

                            <div v-if="saveLanguage === 'en-US'">
                                <img :src="shapes[0].text_img" alt="Triangle Word" class="object-contain w-30 lg:w-45 h-auto">
                            </div>

                             <div v-else>
                                <img :src="shapes[0].text_img_fil" alt="Triangle Word" class="object-contain w-30 lg:w-45 h-auto">
                            </div>

                            <div>
                                <img :src="shapes[0].img" alt="Triangle Image" class="object-contain w-30 md:w-25 lg:w-80 h-auto">
                            </div>
                        </div>
                    </div>

                    
                </div>

                <div class="w-full flex flex-col justify-center items-center gap-y-3" v-if="currentBlock.id === 'draw'">
                    <div  v-if="saveLanguage === 'en-US'">
                        <img :src="shapes[0].text_img" alt="Triangle Word" class="object-contain w-30 lg:w-50 h-auto">
                    </div>

                    <div  v-else>
                        <img :src="shapes[0].text_img_fil" alt="Triangle Word" class="object-contain w-30 lg:w-50 h-auto">
                    </div>

                    <div>
                        <img :src="shapes[0].draw[lineIndex]" alt="Draw Triangle One line" class="object-contain w-45 md:w-35 lg:w-100 h-auto">
                    </div>
                </div>

                <div class="w-full flex flex-col justify-center items-center gap-y-3" v-if="currentBlock.id === 'facts'">
                    <div v-if="saveLanguage === 'en-US'">
                        <img :src="shapes[0].text_img" alt="Triangle Word" class="object-contain w-30 lg:w-50 h-auto">
                    </div>

                    <div v-else>
                        <img :src="shapes[0].text_img_fil" alt="Triangle Word" class="object-contain w-30 lg:w-50 h-auto">
                    </div>

                    <div>
                        <img :src="shapes[0].side" alt="Triangle side" class="object-contain w-45 md:w-35 lg:w-100 h-auto" v-if="lineIndex === 0">
                        <img :src="shapes[0].corner" alt="Triangle Corner" class="object-contain w-45 md:w-35 lg:w-100 h-auto" v-else>
                    </div>
                </div>
                
                <div class="w-full flex  justify-center items-center " v-if="currentBlock.id === 'examples'">

                    <div class="relative">
                        <img :src="container" alt="" class="object-contain w-65 md:w-60 lg:w-148 h-auto">

                        <div class="absolute inset-0 flex flex-col justify-center items-center gap-y-3">
                            <div v-if="saveLanguage === 'en-US'">
                                <img :src="shapes[0].text_img" alt="Triangle Word" class="object-contain w-35 lg:w-50 h-auto">
                            </div>

                            <div v-else>
                                <img :src="shapes[0].text_img_fil" alt="Triangle Word" class="object-contain w-35 lg:w-50 h-auto">
                            </div>

                            <div class="flex gap-x-3 lg:gap-x-5">
                                <img 
                                    v-for="(example, i) in shapes[0].examples" 
                                    :key="i" 
                                    :src="example" 
                                    alt="Shape Examples" 
                                    class="object-contain w-15 lg:w-40 h-auto" 
                                    :class="{ 'animate-bounce': activeShapeIndex === i }"
                                />
                            </div>
                        </div>

                    </div>

                   

                </div>
            </div>

            <!-- Scene 4 -->
            <div 
                class=" flex-1 flex justify-center" 
                v-if="currentScene === 'square' && !highlightNpc"
            >
                <div class="w-full flex flex-col justify-center items-center gap-y-3" v-if="currentBlock.id === 'intro'">
                    <div class="relative">
                        <img :src="container" alt="" class="object-contain w-65 md:w-60 lg:w-148 h-auto">

                        <div class="absolute inset-0 flex flex-col justify-center items-center gap-y-2 lg:gap-y-3">
                            <div v-if="saveLanguage === 'en-US'">
                                <img :src="shapes[1].text_img" alt="Triangle Word" class="object-contain w-30 lg:w-45 h-auto">
                            </div>

                            <div v-else>
                                <img :src="shapes[1].text_img_fil" alt="Triangle Word" class="object-contain w-30 lg:w-45 h-auto">
                            </div>

                            <div>
                                <img :src="shapes[1].img" alt="Triangle Image" class="object-contain w-25 lg:w-60 h-auto">
                            </div>
                        </div>

                    </div>
                </div>


                <div class="w-full flex flex-col justify-center items-center gap-y-3" v-if="currentBlock.id === 'draw'">
                    <div v-if="saveLanguage === 'en-US'">
                        <img :src="shapes[1].text_img" alt="Triangle Word" class="object-contain w-30 lg:w-50 h-auto">
                    </div>

                    <div v-else>
                        <img :src="shapes[1].text_img_fil" alt="Triangle Word" class="object-contain w-30 lg:w-50 h-auto">
                    </div>

                    <div>
                        <img :src="shapes[1].draw[lineIndex]" alt="Draw Square" class="object-contain w-45 md:w-35 lg:w-100 h-auto">
                    </div>
                </div>


                <div class="w-full flex flex-col justify-center items-center gap-y-3" v-if="currentBlock.id === 'facts'">
                    <div v-if="saveLanguage === 'en-US'">
                        <img :src="shapes[1].text_img" alt="Square Word" class="object-contain w-30 lg:w-50 h-auto">
                    </div>

                    <div v-else>
                        <img :src="shapes[1].text_img_fil" alt="Square Word" class="object-contain w-30 lg:w-50 h-auto">
                    </div>

                    <div>
                        <img :src="shapes[1].side" alt="Square side" class="object-contain w-45 md:w-35 lg:w-100 h-auto" v-if="lineIndex === 0">
                        <img :src="shapes[1].corner" alt="Square Corner" class="object-contain w-45 md:w-35 lg:w-100 h-auto" v-else>
                    </div>
                </div>


                <div class="w-full flex flex-col justify-center items-center gap-y-3" v-if="currentBlock.id === 'examples'">
                    <div class="relative">
                        <img :src="container" alt="" class="object-contain w-65 md:w-60 lg:w-148 h-auto">

                        <div class="absolute inset-0 flex flex-col justify-center items-center gap-y-5">
                            <div v-if="saveLanguage === 'en-US'">
                                <img :src="shapes[1].text_img" alt="Triangle Word" class="object-contain w-35 lg:w-50 h-auto">
                            </div>

                            <div v-else>
                                <img :src="shapes[1].text_img_fil" alt="Triangle Word" class="object-contain w-35 lg:w-50 h-auto">
                            </div>

                            <div class="flex gap-x-3 lg:gap-x-5">
                                <img 
                                    v-for="(example, i) in shapes[1].examples" 
                                    :key="i" 
                                    :src="example" 
                                    alt="Shape Examples" 
                                    class="object-contain w-15 lg:w-40 h-auto" 
                                    :class="{ 'animate-bounce': activeShapeIndex === i }"
                                />
                            </div>
                        </div>

                    </div>

                </div>

            </div>

            <!-- Scene 5 -->
            <div 
                class=" flex-1 flex justify-center" 
                v-if="currentScene === 'rectangle' && !highlightNpc"
            >
                <div class="w-full flex flex-col justify-center items-center gap-y-3" v-if="currentBlock.id === 'intro'">
                    <div class="relative">
                        <img :src="container" alt="" class="object-contain w-65 md:w-60 lg:w-148 h-auto">

                        <div class="absolute inset-0 flex flex-col justify-center items-center gap-y-2 lg:gap-y-3">

                            <div v-if="saveLanguage === 'en-US'">
                                <img :src="shapes[2].text_img" alt="Triangle Word" class="object-contain w-30 lg:w-45 h-auto">
                            </div>

                            <div v-else>
                                <img :src="shapes[2].text_img_fil" alt="Triangle Word" class="object-contain w-30 lg:w-45 h-auto">
                            </div>

                            <div>
                                <img :src="shapes[2].img" alt="Triangle Image" class="object-contain w-40 md:w-35 lg:w-80 h-auto">
                            </div>
                        </div>
                    </div>
                </div>

                <div class="w-full flex flex-col justify-center items-center gap-y-3" v-if="currentBlock.id === 'draw'">
                    <div v-if="saveLanguage === 'en-US'">
                        <img :src="shapes[2].text_img" alt="Rectangle Word" class="object-contain w-30 lg:w-50 h-auto">
                    </div>

                    <div v-else>
                        <img :src="shapes[2].text_img_fil" alt="Rectangle Word" class="object-contain w-30 lg:w-50 h-auto">
                    </div>

                    <div>
                        <img :src="shapes[2].draw[lineIndex]" alt="Draw Rectangle" class="object-contain w-40 md:w-35 lg:w-100 h-auto">
                    </div>
                </div>

                <div class="w-full flex flex-col justify-center items-center gap-y-3" v-if="currentBlock.id === 'facts'">
                    <div v-if="saveLanguage === 'en-US'">
                        <img :src="shapes[2].text_img" alt="Rectangle Word" class="object-contain w-30 lg:w-50 h-auto">
                    </div>

                    <div v-else>
                        <img :src="shapes[2].text_img_fil" alt="Rectangle Word" class="object-contain w-30 lg:w-50 h-auto">
                    </div>

                    <div>
                        <img :src="shapes[2].side" alt="Rectangle side" class="object-contain w-45 md:w-40 lg:w-100 h-auto" v-if="lineIndex === 0">
                        <img :src="shapes[2].corner" alt="Rectangle Corner" class="object-contain w-45 md:w-40 lg:w-100 h-auto" v-else>
                    </div>
                </div>

                <div class="w-full flex flex-col justify-center items-center gap-y-3" v-if="currentBlock.id === 'examples'">
                   <div class="relative">
                        <img :src="container" alt="" class="object-contain w-65 md:w-60 lg:w-148 h-auto">

                        <div class="absolute inset-0 flex flex-col justify-center items-center gap-y-3">
                            <div v-if="saveLanguage === 'en-US'">
                                <img :src="shapes[2].text_img" alt="Triangle Word" class="object-contain w-35 lg:w-50 h-auto">
                            </div>

                            <div v-else>
                                <img :src="shapes[2].text_img_fil" alt="Triangle Word" class="object-contain w-35 lg:w-50 h-auto">
                            </div>

                            <div class="flex gap-x-3 lg:gap-x-5">
                                <img 
                                    v-for="(example, i) in shapes[2].examples" 
                                    :key="i" 
                                    :src="example" 
                                    alt="Shape Examples" 
                                    class="object-contain w-15 lg:w-40 h-auto" 
                                    :class="{ 'animate-bounce': activeShapeIndex === i }"
                                />
                            </div>
                        </div>

                    </div>

                </div>

            </div>

            
            <!-- NPC positions -->
            <div class="flex justify-end mr-3 lg:mr-5" v-if="!highlightNpc">
                <img :src="npc_joseph_speaking" alt="NPC" class="object-contain w-40 md:w-37 lg:w-85 h-auto" v-if="isSpeaking"/>
                <img :src="npc_joseph" alt="NPC" class="object-contain w-40 md:w-37 lg:w-85 h-auto" v-else/>
            </div>

            <div class="w-full flex justify-center mr-3 lg:mr-5" v-else>
                <img :src="npc_joseph_speaking" alt="NPC" class="object-contain w-40 md:w-37 tab:w-90 lg:w-85 h-auto" v-if="isSpeaking"/>
                <img :src="npc_joseph" alt="NPC" class="object-contain w-40 md:w-37 lg:w-85 tab:w-103 tab:max-w-90 h-auto" v-else/>
            </div>
            
          
        </div>

            <!-- Chat bar: sticks to bottom of viewport when scrolling -->
            <div class="shrink-0">
                <DialogueContainer :dialogue="text" :isInstruction="true" @clickNext="onNext" @clickReplay="replayLine"/>
            </div>
        </div>


        <div class="absolute inset-0 w-full h-full flex justify-center items-center" v-if="isPauseStage">
            <PauseContainer 
                @clickResume="handlePauseDisplay('resume')" 
                @clickExit="exit"
                @update:sfxVolume="setSfxVolume"
                :sfxVol="currentSfxVol"
                :isMute="isMute"
                @toggleMute="toggleMuteBgm"
            />
        </div>

        <div v-if="isLoading">
            <LoadingContainer :status="loadingStatus"/>
        </div>

        <div v-if="isStagePartComplete">
            <NextStagePartModal :stage_part="'instruction'" @clickNextStagePart="handleNextStagePart"/>
        </div>

       
    </StageLayout>
</template>

<script setup>
    import { onMounted, ref, watch,computed, defineProps,defineEmits, nextTick, onUnmounted } from 'vue';
    import StageLayout from '../../../../Layouts/StageLayout.vue';
    import DialogueContainer from '../../../container/DialogueContainer.vue';
    import { useTypewriter } from '../../../../Composables/useTypeWriter';
    import { useI18n } from "vue-i18n";
    import { useScriptNavigator } from '../../../../Composables/useScriptNavigator';
    import { useAudioPlayer } from '../../../../Composables/useAudioPlayer';
    import PauseContainer from '../../../container/PauseContainer.vue';
    import useStageForm from '../../../../Composables/useStageForm';
    import { route } from 'ziggy-js';
    import { router } from '@inertiajs/vue3';
    import { useLineAwait } from '../../../../Composables/useLineAwait';
    import LoadingContainer from '../../../container/LoadingContainer.vue';
    import Swal from 'sweetalert2';
    import NextStagePartModal from '../../../container/NextStagePartModal.vue';

     

    const geometryMeasurement_bg = '/images/common/backgrounds/geometry-measurement-bg.png';
    const defaultAvatar = '/images/common/default-profile.jpg';
    const npc_joseph = '/images/common/npc/joseph-explaining.png';
    const npc_joseph_speaking = '/images/common/npc/joseph-gif.gif';
    const skipBtn = '/images/common/buttons/nextStageBtn.png';
    const container = '/images/common/container/demo-container.png';
    const exitIcon = '/images/common/npc/exit-icon.png';
    const twoDshapesLogo = '/images/grade1/lessons/geometryMeasurement/2dShapes/twoDshapes-logo.png';

    const shapes = [
        {
            img: '/images/grade1/lessons/geometryMeasurement/2dShapes/triangle.png',
            text: "Triangle",
            text_fil: "Tatsulok",
            text_img: '/images/grade1/lessons/geometryMeasurement/2dShapes/triangle-word.png',
            text_img_fil: '/images/grade1/lessons/geometryMeasurement/2dShapes/tatsulok-word.png',
            side: '/images/grade1/lessons/geometryMeasurement/2dShapes/triangle-side.png',
            corner: '/images/grade1/lessons/geometryMeasurement/2dShapes/triangle-corner.png',
            draw: [
                '/images/grade1/lessons/geometryMeasurement/2dShapes/triangle-one-line.png',
                '/images/grade1/lessons/geometryMeasurement/2dShapes/triangle-two-line.png',
                '/images/grade1/lessons/geometryMeasurement/2dShapes/triangle-three-line.png'
            ],
            examples: [
                '/images/grade1/lessons/geometryMeasurement/2dShapes/watermelon.png',
                '/images/grade1/lessons/geometryMeasurement/2dShapes/pizza.png',
                '/images/grade1/lessons/geometryMeasurement/2dShapes/cake.png'
            ],
            color: '#EDDC47'
        },
        {
            img: '/images/grade1/lessons/geometryMeasurement/2dShapes/square.png',
            text: "Square",
            text_fil: "Parisukat",
            text_img: '/images/grade1/lessons/geometryMeasurement/2dShapes/square-word.png',
            text_img_fil: '/images/grade1/lessons/geometryMeasurement/2dShapes/parisukat-word.png',
            side: '/images/grade1/lessons/geometryMeasurement/2dShapes/square-side.png',
            corner: '/images/grade1/lessons/geometryMeasurement/2dShapes/square-corner.png',
            draw: [
                '/images/grade1/lessons/geometryMeasurement/2dShapes/square-one-line.png',
                '/images/grade1/lessons/geometryMeasurement/2dShapes/square-two-line.png',
                '/images/grade1/lessons/geometryMeasurement/2dShapes/square-three-line.png',
                '/images/grade1/lessons/geometryMeasurement/2dShapes/square-four-line.png'
            ],
            examples: [
                '/images/grade1/lessons/geometryMeasurement/2dShapes/picture-frame.png',
                '/images/grade1/lessons/geometryMeasurement/2dShapes/clock.png',
                '/images/grade1/lessons/geometryMeasurement/2dShapes/window.png'
            ],
            color: '#5DD243'
        },
        {
            img: '/images/grade1/lessons/geometryMeasurement/2dShapes/rectangle.png',
            text: "Rectangle",
            text_fil: "Parihaba",
            text_img: '/images/grade1/lessons/geometryMeasurement/2dShapes/rectangle-word.png',
            text_img_fil: '/images/grade1/lessons/geometryMeasurement/2dShapes/parihaba-word.png',
            side: '/images/grade1/lessons/geometryMeasurement/2dShapes/rectangle-side.png',
            corner: '/images/grade1/lessons/geometryMeasurement/2dShapes/rectangle-corner.png',
            draw: [
                '/images/grade1/lessons/geometryMeasurement/2dShapes/rectangle-one-line.png',
                '/images/grade1/lessons/geometryMeasurement/2dShapes/rectangle-two-line.png',
                '/images/grade1/lessons/geometryMeasurement/2dShapes/rectangle-three-line.png',
                '/images/grade1/lessons/geometryMeasurement/2dShapes/rectangle-four-line.png'
            ],
            examples: [
                '/images/grade1/lessons/geometryMeasurement/2dShapes/door.png',
                '/images/grade1/lessons/geometryMeasurement/2dShapes/table.png',
                '/images/grade1/lessons/geometryMeasurement/2dShapes/blackboard.png'
            ],
            color: '#D243BF'
        }         
    ];


    const props = defineProps({
        isInstructionEnd: {type: Boolean, default: false},
        profile_pic: String,
        username: String,
        totalStar: Number,
        stageStatus: String
    });


    const isPauseStage = ref(false);
    const lesson_id = 1;
    const star_earned = 0;
    const status = ref("instruction_start");
    const {saveLessonProgress,saveInstructionProgress, getInstructionProgress} = useStageForm();

    const emit = defineEmits(['updateisIntructionEnd', 'skipInstruction']);

    const {locale } = useI18n({useScope: 'global'});

    const saveLanguage = locale.value;


    const { t,tm,te } = useI18n();
    const SCRIPT_KEY = 'grade1.geometryMeasurement.stage1';
    const script = tm(SCRIPT_KEY);

    console.log("script: ", tm(SCRIPT_KEY));

    // Define global scene order 
    const sceneOrder = ['intro','shapesExample','triangle','square','rectangle'];
    
    const { 
        // state
        sceneIndex, blockIndex, lineIndex,
        currentScene, currentBlock, currentLine, lines, blocks,
        
        //actions
        next, resetScene 
    } = useScriptNavigator(script, sceneOrder);

    const { text, isTyping, isPaused, speed, play, pause, resume, skip, setSpeed } = useTypewriter(120); // typing effect
    const { load, playAudio, stopAudio,pauseAudio, isPlaying, onEndedOnce, audioEl,checkAudioEnd, isAudioEnded, currentSrc,setVolume } = useAudioPlayer();
    
    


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
        isStagePartComplete.value = true;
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


        
        // console.log("Current Mode: ", newMode);
        // mode.value = newMode;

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
    const activeShapeIndex = ref(null);

    //visual cues like a scene pattern or controller
    function runCues() {
        const currScene = currentScene.value;
        const currBlock = currentBlock.value?.id ?? 'default';
        const li = lineIndex.value;

        // console.log("Scene Index: ", sceneIndex.value);
        // console.log("Block index: ", blockIndex.value);
        // console.log("Line index: ", lineIndex.value);

        // reset defaults
        highlightNpc.value = false;
        activeShapeIndex.value = null;

        //example scene rules

        if(currScene === 'intro'){ //scene 1
            highlightNpc.value = true

            if(li === 1){
                highlightNpc.value = false;

            }
        }

        //scene 2
        if(currScene === 'shapesExample'){
            if(li === 1){
                activeShapeIndex.value = 0;
            }else if(li === 2){
                activeShapeIndex.value = 1;
            }else if(li === 3){
                activeShapeIndex.value = 2;
            }else{
                activeShapeIndex.value = null;
            }
        }

        //scene 3
        if(currScene === 'triangle'){
            if(currBlock === 'examples'){
                if(li === 1){
                    activeShapeIndex.value = 0;
                }else if(li === 2){
                    activeShapeIndex.value = 1;
                }else if(li === 3){
                    activeShapeIndex.value = 2;
                }
            }
        }

        //scene 4
        if(currScene === 'square'){
            if(currBlock === 'examples'){
                if(li === 1){
                    activeShapeIndex.value = 0;
                }else if(li === 2){
                    activeShapeIndex.value = 1;
                }else if(li === 3){
                    activeShapeIndex.value = 2;
                }
            }
        }


         //scene 5
        if(currScene === 'rectangle'){
            if(currBlock === 'examples'){
                if(li === 1){
                    activeShapeIndex.value = 0;
                }else if(li === 2){
                    activeShapeIndex.value = 1;
                }else if(li === 3){
                    activeShapeIndex.value = 2;
                }
            }
        }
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
            autoAdvanceTimeout.value = null;
            if(!isPauseStage.value){
                const {advanced} = next();
                if(!advanced){
                    await updateStage();
                }
            }
            
        }, 2000);
        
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

    const currentSfxVol = ref(100);
    function setSfxVolume(sfxVol)
    {
        currentSfxVol.value = sfxVol;
        console.log("SFX vol: ", currentSfxVol.value);
        setVolume(currentSfxVol.value);
    }

    const isMute = ref(false);
    const toggleMuteBgm = () => {
        isMute.value = !isMute.value;
        window.bgm.muted = isMute.value;
    };

    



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
            console.log("Pause");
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

        window.bgm.volume = 0.1;
        
        if(props.stageStatus === 'instruction_done' || props.stageStatus === 'completed' || props.stageStatus === 'interactivity_done'){
            isReadyToSkip.value = true;
            console.log("Stage Status: ", props.stageStatus);
        }

        if(props.stageStatus !== 'instruction_done' && props.stageStatus !== 'completed' && props.stageStatus !== 'interactivity_done'){
            const progress = await getInstructionProgress(lesson_id);
            console.log("Instruction Progress: ", progress);

            if(progress && progress.line_index !== undefined){
                console.log("Progress entered");
                lineIndex.value = progress.line_index;
                sceneIndex.value = progress.scene_index;
                blockIndex.value = progress.block_index;
            }
        }

        

        console.log("Stage Status: ", props.stageStatus);
        setTimeout(() => {
            // startAuto();
            speak(); 
        }, 500);
    });

    
    



</script>
