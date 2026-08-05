<template>
    
    <StageLayout 
        :background="geometryMeasurement_bg" 
        :avatar="props.profile_pic" 
        :username="props.username" 
        :totalStar="props.totalStar"
        @clickMenu="handlePauseDisplay('pause')"
    >

        <div class="absolute top-[-2rem] md:top-[-1 rem] left-5" v-if="isReadyToBack">
            <button @click="backToInstruction" class="cursor-pointer">
                <img :src="prevBtn" alt="" class="object-contain w-10 lg:w-15 h-auto">
            </button>
        </div>

        <div class="absolute top-[-2rem] right-5" v-if="isReadyToSkip">
            <button @click="skipInteractivity" class="cursor-pointer">
                <img :src="skipBtn" alt="" class="object-contain w-10 lg:w-15 h-auto">
            </button>
        </div>

        <div class="h-full w-full flex flex-col mt-5 md:mt-5 lg:mt-10 tab:mt-[10%]">

            <div class="flex-1 flex">


                <!-- scene 1: intro -->
                <div 
                    class=" flex-1 flex justify-center" 
                    v-if="currentBlock.id === 'triangleQuestion' && !highlightNpc && !hasQuestionData"
                >   

                    <div class="relative">

                        <img :src="container" alt="" class="object-contain w-65 md:w-60 lg:w-148 h-auto">

                        <div class="absolute w-full inset-0 flex justify-center items-center gap-y-5 md:gap-y-5 lg:gap-y-10">
                            <div>
                                <img :src="shapes[0].img" alt="Triangle Word" class="object-contain w-35 md:w-30 lg:w-70 h-auto">
                            </div>
                        </div>
                    </div>
                    
                </div>

                <!-- scene 2: with Triangle Question and choices: hasQuestionData is set to true because the question_data has data -->
                <div 
                    class=" flex-1 flex justify-center"
                    v-if="currentBlock.id === 'triangleQuestion' && !highlightNpc && hasQuestionData"
                >
                    <div class="relative">
                        <img :src="container" alt="" class="object-contain w-70 md:w-60 lg:w-148 h-auto">


                        <div class="absolute w-full inset-0 flex flex-col justify-center items-center gap-y-2 py-2">
                            <div>
                                <img :src="shapes[0].img" alt="Triangle Word" class="object-contain w-20 lg:w-60 h-auto">
                            </div>

                            <div class="flex flex-col justify-center items-center gap-y-2">
                                <img :src="question_mark" alt="Triangle Image" class="object-contain w-5 lg:w-10 h-auto" v-if="!isCorrect">
                                <img 
                                    :src="saveLanguage === 'en-US' ? shapes[0].text_img : shapes[0].fil_text_img" 
                                    alt="Triangle Image" 
                                    class="object-contain w-35 md:w-30 lg:w-80 h-auto" 
                                    v-if="isCorrect"
                                >
                                <img :src="question_line" alt="Triangle Image" class="object-contain w-30 md:w-25 lg:w-70 h-auto" >
                            </div>
                        </div>

                    </div>

                   
                </div>

                <!-- scene 3:Square Intro -->
                <div 
                    class=" flex-1 flex justify-center"
                    v-if="currentBlock.id === 'squareQuestion' && !highlightNpc && !hasQuestionData"
                >   

                    <div class="relative">
                        <img :src="container" alt="" class="object-contain w-70 md:w-60 lg:w-148 h-auto">

                        <div class="absolute w-full inset-0 flex justify-center items-center">
                            <div>
                                <img :src="shapes[1].img" alt="Square Word" class="object-contain w-20 lg:w-65 h-auto">
                            </div>
                        </div>
                    </div>
                    

                </div>


                <!-- scene 4: with Square Question and choices: hasQuestionData is set to true because the question_data has data -->
                <div 
                    class=" flex-1 flex justify-center"
                    v-if="currentBlock.id === 'squareQuestion' && !highlightNpc && hasQuestionData"
                >

                    <div class="relative">
                        <img :src="container" alt="" class="object-contain w-70 md:w-60 lg:w-148 h-auto">

                        <div class="absolute w-full inset-0 flex flex-col justify-center items-center gap-y-2">
                            <div>
                                <img :src="shapes[1].img" alt="Square Word" class="object-contain w-20 lg:w-55 h-auto">
                            </div>

                            <div class="flex flex-col justify-center items-center gap-y-2">
                                <img :src="question_mark" alt="Question mark" class="object-contain w-5 md:w-3 lg:w-10 h-auto" v-if="!isCorrect">
                                <img 
                                    :src="saveLanguage === 'en-US' ? shapes[1].text_img : shapes[1].fil_text_img" 
                                    alt="Square Image" 
                                    class="object-contain w-30 md:w-25 lg:w-70 h-auto" 
                                    v-if="isCorrect"
                                >
                                <img :src="question_line" alt="Square Image" class="object-contain w-30 md:w-25 lg:w-70 h-auto">
                            </div>
                        </div>

                    </div>
                    
                </div>

                <!-- scene 5:Rectangle Intro -->
                <div 
                    class=" flex-1 flex justify-center"
                    v-if="currentBlock.id === 'rectangleQuestion' && !highlightNpc && !hasQuestionData"
                >   

                    <div class="relative">
                        <img :src="container" alt="" class="object-contain w-70 md:w-60 lg:w-148 h-auto">

                        <div class="absolute w-full inset-0 flex justify-center items-center">
                            <div>
                                <img :src="shapes[2].img" alt="Rectangle Image" class="object-contain w-40 lg:w-90 h-auto">
                            </div>
                        </div>
                    </div>
                    

                </div>

                <!-- scene 5: with Rectangle Question and choices: hasQuestionData is set to true because the question_data has data -->
                <div 
                    class=" flex-1 flex justify-center"
                    v-if="currentBlock.id === 'rectangleQuestion' && !highlightNpc && hasQuestionData"
                >

                    <div class="relative">
                        <img :src="container" alt="" class="object-contain w-70 md:w-60 lg:w-148 h-auto">
                        <div class="absolute w-full flex inset-0 flex-col justify-center items-center gap-y-2">
                            <div>
                                <img :src="shapes[2].img" alt="Rectangle Image" class="object-contain w-30 md:w-25 lg:w-90 h-auto">
                            </div>

                            <div class="flex flex-col justify-center items-center gap-y-2">
                                <img :src="question_mark" alt="Question mark" class="object-contain w-5 md:w-3 lg:w-10 h-auto" v-if="!isCorrect">
                                <img 
                                    :src="saveLanguage === 'en-US' ? shapes[2].text_img : shapes[2].fil_text_img" 
                                    alt="Rectangle Word" 
                                    class="object-contain w-30 md:w-25 lg:w-70 h-auto" 
                                    v-if="isCorrect"
                                >
                                <img :src="question_line" alt="Question Line" class="object-contain w-30 md:w-25 lg:w-90 h-auto">
                            </div>
                        </div>
                    </div>
                    
                </div>


                

                <!-- NPC positions -->
                <div class="flex justify-end mr-3 lg:mr-5" v-if="!highlightNpc && !feedbackHighlight">
                    <div class="flex flex-col items-center" v-if="hasQuestionData">
                        <img :src="dialogue_bubble" alt="Dialogue bubble" class="object-contain w-30 md:w-23 lg:w-35 h-auto">
                        <img :src="npc_joseph_speaking" alt="Playground" class="object-contain w-28 md:w-23 lg:w-68 h-auto" v-if="isSpeaking"/>
                        <img :src="npc_joseph" alt="Playground" class="object-contain w-28 md:w-23 lg:w-68 h-auto" v-else/>

                    </div>

                    <div v-else>
                        <img :src="npc_joseph_speaking" alt="Playground" class="object-contain w-40 md:w-35 tab:w-90 lg:w-85 h-auto" v-if="isSpeaking"/>
                        <img :src="npc_joseph" alt="Playground" class="object-contain w-40 md:w-35 lg:w-85 h-auto" v-else/>
                    </div>
                   
                </div>

                
                <div class="w-full flex justify-center mr-3 lg:mr-5" v-if="highlightNpc && !feedbackHighlight">
                    <img :src="npc_joseph_speaking" alt="Playground" class="object-contain w-40 md:w-35 lg:w-85 h-auto" v-if="isSpeaking"/>
                    <img :src="npc_joseph" alt="Playground" class="object-contain w-40 md:w-35 lg:w-85 h-auto" v-else/>
                </div>                
                
            </div>

            <!-- Chat bar: sticks to bottom of viewport when scrolling -->
            <div class="shrink-0">
                <DialogueContainer :dialogue="text" :isFeedback="feedbackHighlight" @clickNext="onNext" v-if="!hasQuestionData"/>
                <ChoicesContainer 
                    :choices="question_data.choices"
                    :attempt="attempt"
                    :isWaiting="isWaiting"
                    v-if="hasQuestionData && !feedbackHighlight"
                    @clickNext="handleChoice"
                />
            </div>
        </div>

        <div class="absolute top-5 w-full h-full flex justify-center items-center" v-if="isPauseStage">
            <PauseContainer 
                @clickResume="handlePauseDisplay('resume')" 
                @clickExit="exit"
                @update:sfxVolume="setSfxVolume"
                :sfxVol="currentSfxVol"
                :isMute="isMute"
                @toggleMute="toggleMuteBgm"
            />
        </div>

        <div 
            v-if="feedbackHighlight"
            class="fixed inset-0 w-screen h-screen bg-[rgba(0,0,0,0.5)] z-99 flex flex-col items-center justify-center"
        >   

            <div class="absolute top-4 right-4 z-[200] ">
                <button 
                    @click="stopFeedback"
                    class="transition-transform duration-200 hover:scale-110 cursor-pointer"
                >
                    <img :src="crossBtn" alt="" class="object-contain w-10 h-auto">
                </button>
            </div>
            
        

            <div class="flex w-full justify-center items-center mt-[10%]">

                <!-- if meron feedback image nasa dulo npc then left side the hint image -->
                <div 
                    v-if="feedback.img" 
                    class="relative flex-1 flex justify-center items-center"
                >
                    <img :src="container" alt="Hint container" class="object-contain w-70 md:w-65 lg:w-120 h-auto">

                    <div class="absolute inset-0 flex justify-center items-center">
                        <img :src="feedback.img" alt="" class="object-contain w-35 lg:w-55 h-auto" />
                    </div>

                </div>

                <div v-if="feedback.img" class="flex justify-end mr-0 lg:mr-5">
                    <img :src="npc_joseph_speaking" alt="Playground" class="object-contain w-40 lg:w-84 h-auto" />
                </div>

                <div v-else class="w-full flex justify-center">
                    <img :src="npc_joseph_speaking" alt="Playground" class="object-contain w-40 lg:w-84 h-auto" />
                </div>
            </div>

            <div class="w-full shrink-0">
                <DialogueContainer 
                    :dialogue="text" 
                    :isFeedback="feedbackHighlight" 
                    @clickNext="onNext" 
                    v-if="!hasQuestionData || feedbackHighlight"
                />
            </div>
        </div>


        <!-- <div class="fixed inset-0 bg-[rgba(0,0,0,0.5)] z-50 w-full h-full flex flex-col items-center justify-center" v-if="feedbackHighlight">
            <img :src="npc_joseph_speaking" alt="Playground" class="object-contain w-57 md:w-58 lg:w-106 h-auto" />
            <DialogueContainer :dialogue="text" :isFeedback="feedbackHighlight" @clickNext="onNext" v-if="!hasQuestionData || feedbackHighlight"/>
        </div> -->

        
        <div v-if="isLoading">
            <LoadingContainer :status="loadingStatus"/>
        </div>

        <div v-if="isStagePartComplete">
            <NextStagePartModal :stage_part="'interactivity'" @clickNextStagePart="handleNextStagePart"/>
        </div>
        
    </StageLayout>



</template>

<script setup>
    import { computed, onMounted, ref, watch, defineEmits,defineProps } from 'vue';
    import StageLayout from '../../../../Layouts/StageLayout.vue';
    import DialogueContainer from '../../../container/DialogueContainer.vue';
    import ChoicesContainer from '../../../container/ChoicesContainer.vue';
    import { useI18n } from 'vue-i18n';
    import { useScriptNavigator } from '../../../../Composables/useScriptNavigator';
    import { useTypewriter } from '../../../../Composables/useTypeWriter';
    import { useAudioPlayer } from '../../../../Composables/useAudioPlayer';
    import PauseContainer from '../../../container/PauseContainer.vue';
    import useStageForm from '../../../../Composables/useStageForm';
    import LoadingContainer from '../../../container/LoadingContainer.vue';
    import { router } from '@inertiajs/vue3';
    import { route } from 'ziggy-js';
    import Swal from 'sweetalert2';
    import NextStagePartModal from '../../../container/NextStagePartModal.vue';

    const geometryMeasurement_bg = '/images/common/backgrounds/geometry-measurement-bg.png';
    const defaultAvatar = '/images/common/default-profile.jpg';
    const npc_joseph = '/images/common/npc/joseph-explaining.png';
    const question_line = '/images/grade1/lessons/geometryMeasurement/2dShapes/question_line.png';
    const question_mark = '/images/grade1/lessons/geometryMeasurement/2dShapes/question-mark.png';
    const dialogue_bubble = '/images/grade1/lessons/geometryMeasurement/2dShapes/right-answer-bubble.png';
    const skipBtn = '/images/common/buttons/nextStageBtn.png';
    const prevBtn = '/images/common/buttons/prevBtn.png';
    const container = '/images/common/container/demo-container.png';
    const npc_joseph_speaking = '/images/common/npc/joseph-gif.gif';
    const exitIcon = '/images/common/npc/exit-icon.png';
    const crossBtn = '/images/common/buttons/crossBtn.png';

    const shapes = [
        {
            img: '/images/grade1/lessons/geometryMeasurement/2dShapes/triangle.png',
            text: "Triangle",
            text_img: '/images/grade1/lessons/geometryMeasurement/2dShapes/triangle-word.png',
            fil_text_img: '/images/grade1/lessons/geometryMeasurement/2dShapes/tatsulok-word.png',
        },
        {
            img: '/images/grade1/lessons/geometryMeasurement/2dShapes/square.png',
            text: "Square",
            text_img: '/images/grade1/lessons/geometryMeasurement/2dShapes/square-word.png',
            fil_text_img: '/images/grade1/lessons/geometryMeasurement/2dShapes/parisukat-word.png',
        },
        {
            img: '/images/grade1/lessons/geometryMeasurement/2dShapes/rectangle.png',
            text: "Rectangle",
            text_img: '/images/grade1/lessons/geometryMeasurement/2dShapes/rectangle-word.png',
            fil_text_img: '/images/grade1/lessons/geometryMeasurement/2dShapes/parihaba-word.png',
        }         
    ];

    const props = defineProps({
        profile_pic: String,
        username: String,
        totalStar: Number,
        stageStatus: String
    });

    const emit = defineEmits(['updateisInteractivityEnd', 'skipInteractivity', 'backToInstruction']); 

    const { t,tm,te } = useI18n();
    const SCRIPT_KEY = 'grade1.geometryMeasurement.stage1';
    const script = tm(SCRIPT_KEY);
   
    console.log("Interactivity Script: ", script);
    const sceneOrder = ['interactivity'];

    const {locale } = useI18n({useScope: 'global'});

    const saveLanguage = locale.value;


    const { 
        // state
        sceneIndex, blockIndex, lineIndex,
        currentScene, currentBlock, currentLine, lines, blocks, questions,

        //actions
        next, resetScene 
    } = useScriptNavigator(script, sceneOrder);

    const { text, isTyping, isPaused, speed, play, pause, resume, skip, setSpeed } = useTypewriter(35); // typing effect
    const { load, playAudio, stopAudio, pauseAudio, onEndedOnce, setVolume, isPlaying } = useAudioPlayer(); // audio player

    const highlightNpc = ref(false); 

    const question_data = ref(null); // container of question data of the block
    function runCues() {
        const currScene = currentScene.value;
        const currBlock = currentBlock.value?.id ?? 'default';
        const question = currentBlock.value?.question; // use Script Navigator to get the question data of the current block

        console.log("Current Question: ", question);
        
        const li = lineIndex.value;

        highlightNpc.value = false;

        if(currBlock === 'intro'){
            highlightNpc.value = true;
        }

        if(currBlock === 'triangleQuestion'){
            highlightNpc.value = false;
            question_data.value = question; // set the question data of the current block
        }

        if(currBlock === 'squareQuestion'){
            console.log("Inner square Question");
            highlightNpc.value = false;
            question_data.value = question; // set the question data of the current block
        }

        if(currBlock === 'rectangleQuestion'){
            highlightNpc.value = false;
            question_data.value = question; // set the question data of the current block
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



    function speak() {
        const line = currentText.value;
        const lineAudio = currentAudio.value;

        if (!line){
            stopAudio();
            return;
        }

        play(line);   // from useTypewriter

        if(lineAudio){
            load?.(lineAudio);
            playAudio?.();
        }else{
            stopAudio?.();
        }
                          
        runCues(); 
    }

    watch([sceneIndex, blockIndex, lineIndex], () => {
        console.log("Next Block: ", currentBlock.value.id);
        speak();  // if any index changes, re-speak and re-run cues
    },{ immediate: true });



    

    const hasQuestionData = ref(false);
    function onNext() {
        if (isTyping.value) {    //check if still typing
            skip();     // fast-forward the typing
            stopAudio?.(); //stop audio
            return;
        }

        if(question_data.value){
            console.log("Raw Question Data: ", question_data.value);
            hasQuestionData.value = true;
        }else{
            next(); // move to the next line
        }
    }

    const isCorrect = ref(false);
    const attempt = ref(0);

    const feedback = ref({
        audio: null,
        text: null,
        img: null
    });

    const feedbackHighlight = ref(false);
    const isWaiting = ref(false);


    const lesson_id = 1;
    const star_earned = 0;
    const status = ref("instruction_done");
    const {saveLessonProgress} = useStageForm();
    const isStagePartComplete = ref(false);
    
    const handleChoice = (key) => {
        if (!key) {
            return;
        }

        console.log("Selected choice key:", key);
        console.log("Waiting value: ", isWaiting.value);

        if (isTyping.value) {
            skip();
        }

        if (isWaiting.value) {
            return;
        }

        if (key === question_data.value.correct) {
            //if correct
            isWaiting.value = true;
            isCorrect.value = true;
            attempt.value = 0;

            feedback.value = question_data.value.feedback.correct.audio;
            console.log("Feedback: ", question_data.value.feedback.correct.audio);

            // play the correct feedback
            load?.(feedback.value);
            playAudio?.();
            play(text.value);

            // wait until audio really ends before advancing
            onEndedOnce(async () => {

                hasQuestionData.value = false;
                question_data.value = null;
                isCorrect.value = false;
                isWaiting.value = false; // reset
                
                const { advanced } = next(); // move to the next line

                if (!advanced) {
                    status.value = "interactivity_done";
                    isLoading.value = true;
                    loadingStatus.value = "Saving progress";
                    
                    // save progress if not already marked
                    if (
                        props.stageStatus !== "completed" &&
                        props.stageStatus !== "interactivity_done"
                    ) {
                        console.log("Saving Student Progress...");
                        try {
                            await saveLessonProgress(lesson_id, star_earned, status.value);
                        } catch (error) {
                            console.error("Error saving lesson progress:", error);
                        }finally{
                            isLoading.value = false;
                            loadingStatus.value = "Exiting";
                        }
                    }

                    console.log("END of The Interactivity! stage part");
                    isStagePartComplete.value = true;

                    console.log("isStagePartComplete: ", isStagePartComplete.value);
                }

                
            });
        } else {
            //if wrong
            attempt.value++;
            isWaiting.value = true;

            const audioIndex = (attempt.value - 1) % question_data.value.feedback.hints.audio.length;

            console.log("Audio Index: ", audioIndex);
            feedbackHighlight.value = true;

            feedback.value = {
                audio: question_data.value.feedback.hints.audio[audioIndex],
                text: question_data.value.feedback.hints.text[audioIndex],
                img: question_data.value.feedback.hints.img[audioIndex]
            };

            // feedback.value = question_data.value.feedback.hints.audio[audioIndex];
            // text.value = question_data.value.feedback.hints.text[audioIndex];

            // play wrong-answer feedback
            load?.(feedback.value.audio);
            playAudio?.();
            play(feedback.value.text);

            // wait until audio ends before resetting
            onEndedOnce(() => {
                const interval = setInterval(() => {
                    if (!isTyping.value) {
                        clearInterval(interval);
                        isWaiting.value = false;
                        feedbackHighlight.value = false;
                    }
                }, 1000);
            });
        }

        if (!feedback.value) {
            stopAudio?.();
        }
    };

    function handleNextStagePart() {
        isStagePartComplete.value = false;
        emit('updateisInteractivityEnd');
    }



    const stopFeedback = () => {
        // stop typing if still typing
        if (isTyping.value) {
            skip();           // fast-forward typing animation
        }

        // stop audio if playing
        stopAudio?.();         // stop wrong-answer feedback audio

        // reset states
        isWaiting.value = false;
        feedbackHighlight.value = false;

        console.log("Feedback stopped.");
    };



    const isPauseStage = ref(false);
    const handlePauseDisplay = (action) => {
        if(action === 'pause'){
            isPauseStage.value = true;
            pause();
            pauseAudio();
            
        }else if(action === 'resume'){
            window.bgm.volume = 0.1;
            isPauseStage.value = false;
            if(isTyping.value){
                playAudio?.();
                resume();
            }
        }
    }

    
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
        console.log("SFX vol: ", currentSfxVol.value);
        setVolume(currentSfxVol.value);
    }

    const isMute = ref(false);
    const toggleMuteBgm = () => {
        isMute.value = !isMute.value;
        window.bgm.muted = isMute.value;
    };


    
    const isLoading = ref(false);
    const loadingStatus = ref("Exiting");

    const exit = async () => {



        const result = await Swal.fire({
            title: 'Exit the Game?',
            text: "Are you sure you want to leave now? Your current progress might not be saved.",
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
                await saveLessonProgress(lesson_id, star_earned, status.value);
            }catch(error){
                console.error("Error saving lesson progress:", error);
            }
        }

        setTimeout(()=>{
            isLoading.value = false;
            router.visit(route('student.index'));
        }, 3000);
    }

    const isReadyToSkip = ref(false);
    const isReadyToBack = ref(false);
    onMounted(() => {
        window.bgm.volume = 0.1;
        if(props.stageStatus === 'completed' || props.stageStatus === 'interactivity_done'){
            isReadyToSkip.value = true;
        }

        if(props.stageStatus === 'instruction_done' || props.stageStatus === 'completed' || props.stageStatus === 'interactivity_done'){
            isReadyToBack.value = true;
        }
    });
    
    const currentPage = 'interactivity';
    const skipInteractivity = () => {
        emit('skipInteractivity', currentPage);
    }

    const backToInstruction = () =>{
        emit('backToInstruction');
    }


</script>