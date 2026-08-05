<template>

    <StudentMenuLayout 
        :background="background" 
        :avatar="props.profile_pic" 
        :total_star="props.total_star" 
        :username="props.username" 
        @click-view-profile="viewProfile"
        @clickViewLeaderboard="viewLeaderboard"
    >
        <div class="absolute top-10 md:top-15 lg:top-20 right-2" v-if="!selectedCategory && props.gradeLevel.name === 'Grade 1'">
            <div class="flex flex-col">
                <button @click="openQuizSection">
                    <img :src="quizBtn" alt="" class="object-contain w-15 md:w-20 lg:w-35 h-auto cursor-pointer"> 
                </button>
                
            </div>
        </div>

        <div class="w-full flex justify-center items-center gap-x-5 lg:gap-x-10 px-2" v-if="!selectedCategory">
            <div class="relative">
                <img :src="numberOperation_category" alt="Number operation category banner" class="object-contain sm:w-55 md:w-50 lg:w-110 h-auto">

                <div class="absolute inset-0 mb-8 md:mb-10 lg:mb-0 w-full flex flex-col justify-center items-center gap-y-3 lg:gap-y-5">
                    <div class="relative">
                        <img :src="starContainer" alt="" class="object-contain w-35 md:w-40 lg:w-70 h-auto">

                        <div class="absolute top-4 lg:top-7 left-5 lg:left-14">
                            <p class="text-xl md:text-2xl lg:text-[40px] font-bold" style="color:#FBA900; -webkit-text-stroke:1px black;">{{ props.numberStars }}</p>
                        </div>

                        <div class="absolute top-4 lg:top-7 right-5 lg:right-10">
                            <p 
                                class="text-xl md:text-2xl lg:text-[40px] font-bold" 
                                style="color:#FBA900; -webkit-text-stroke:1px black;"
                            >
                                {{ props.gradeLevel.name === 'Grade 1' ? 15 : 10 }}
                            </p>
                        </div>
                    </div>
                      

                    <img 
                        :src="selectBtn" 
                        alt="Select Button" 
                        class="object-contain w-30 md:w-35 lg:w-60 h-auto cursor-pointer transition-transform duration-200 hover:scale-110"
                        @click="handleCategorySelection('numberOperation')"
                    >
                </div>
            </div>

            <div class="relative" v-if="props.gradeLevel.name === 'Grade 1'">
                <img :src="geometryMeasurement_category" alt="Number operation category banner" class="object-contain sm:w-55 md:w-50 lg:w-110 h-auto">
                
                <div class="absolute inset-0 mb-8 md:mb-10 lg:mb-0 w-full flex flex-col justify-center items-center gap-y-3 lg:gap-y-5">

                    <div class="relative">
                        <img :src="starContainer" alt="" class="object-contain w-35 lg:w-70 h-auto">

                        <div class="absolute top-4 lg:top-7 left-5 lg:left-14">
                            <p class="text-xl md:text-2xl lg:text-[40px] font-bold" style="color:#FBA900; -webkit-text-stroke:1px black;">{{ props.geometryStars }}</p>
                        </div>

                        <div class="absolute top-4 lg:top-7 right-5 lg:right-10">
                            <p class="text-xl md:text-2xl lg:text-[40px] font-bold" style="color:#FBA900; -webkit-text-stroke:1px black;">15</p>
                        </div>
                    </div>
                      

                    <img 
                        :src="selectBtn" 
                        alt="Select Button" 
                        class="object-contain w-30 md:w-35 lg:w-60 h-auto cursor-pointer transition-transform duration-200 hover:scale-110"
                        @click="handleCategorySelection('geometryMeasurement')"
                    >
                </div>
            </div>

            <div class="relative" v-else>
                <img :src="quizArena_category" alt="quiz arena category" class="object-contain sm:w-55 md:w-50 lg:w-110 h-auto">

                <div class="absolute inset-0 flex flex-col gap-y-2 justify-center items-center">
                    <div class="w-full flex flex-col gap-y-2 lg:gap-y-3 justify-center items-center">
                        <input 
                            type="text" 
                            v-model="joinCode"
                            @keyup.enter="handleJoinQuiz"
                            class="w-[70%] bg-[#D9D9D9] text-[#542807] py-1 lg:py-3 px-3 outline-none font-bold text-sm lg:text-lg text-center rounded-full"
                            placeholder="Enter Join code..."
                        >

                        <button 
                            type="button"
                            @click="handleJoinQuiz"
                            class="cursor-pointer transition-transform duration-200 hover:scale-110"
                        >
                            <img :src="joinBtn" alt="Join Button" class="object-contain w-[70px] lg:w-[100px] h-auto">
                        </button>
                    </div>

                    <div>
                        <button
                            class="cursor-pointer transition-transform duration-200 hover:scale-110"
                            @click="openQuizSection"
                        >
                            <img :src="viewQuizBtn" alt="View Button" class="object-contain w-[110px] md:w-[105px] lg:w-[200px] h-auto">
                        </button>
                    </div>

                </div>

            </div>



        </div>



        <div v-if="selectedCategory" class="w-full h-full">

            <div class="absolute top-20 lg:top-35 left-3  md:left-5 lg:left-5">
                <button @click="goToMenu">
                    <img :src="backBtn" alt="Back Button" class="object-contain w-20 md:w-25 lg:w-30 h-auto cursor-pointer transition-transform duration-200 hover:scale-110">
                </button>
            </div>

            <div class="w-full flex justify-center mt-10 md:mt-0 lg:mt-0">
                <img :src="banner" alt="Banner" class="object-contain w-60 md:w-65 lg:w-100 h-auto">
            </div>

            <div class="w-full h-full flex items-center justify-center px-2" v-if="props.gradeLevel">
                <Grade1StageSelection 
                    v-if="props.gradeLevel.name === 'Grade 1'"
                    :category="selectedCategory" 
                    :lesson_progress="props.lesson_progress"
                    @stage-select="handleStageSelect"
                    
                />

                <Grade2StageSelection 
                    v-else-if="props.gradeLevel.name === 'Grade 2'"
                    :category="selectedCategory" 
                    :lesson_progress="props.lesson_progress"
                    @stage-select="handleStageSelect"
                />

                <Grade3StageSelection 
                    v-else
                    :category="selectedCategory"
                    :lesson_progress="props.lesson_progress"
                    @stage-select="handleStageSelect"
                />
            </div>
        </div>
       
       
        <div class="absolute top-5 w-full h-full flex justify-center items-center" v-if="isViewProfile">
            <UserProfileCustomization 
                :student-info="student_info" 
                :stage-progress="stageProgress"
                @close-view-profile="closeViewProfile"
            />
        </div>


        <div class="absolute bottom-5 left-5" v-if="!selectedCategory">
            <div class="flex flex-col">
                <button @click="logout">
                    <img :src="exitBtn" alt="" class="object-contain w-25 md:w-30 lg:w-35 h-auto cursor-pointer"> 
                </button>
            </div>
        </div>


        <div v-if="isJoinQuiz && !isLoading">
            <JoinQuizContainer 
                :quiz_history="quizHistory" 
                :unfinshed_quiz="latestUnfinishedQuiz"
                @close-join-container="() => isJoinQuiz = false"
            />
        </div>

        <div v-if="isViewLeaderboard && !isLoading">
            <LeaderboardContainer 
                :leaderboards="leaderboardData"
                :student_id="props.student_id ?? null"
                @close-leaderboard="closeLeaderboard"
            />
        </div>


        <div v-if="isLoading">
            <LoadingContainer :status="loadingStatus"/>
        </div>
        
    </StudentMenuLayout>
    
</template>

<script setup>
    import { route } from "ziggy-js";
    import { router } from "@inertiajs/vue3";
    import StudentMenuLayout from "../../Layouts/StudentMenuLayout.vue";
    import { useI18n } from "vue-i18n";
    import { ref, defineProps, onMounted } from "vue";
    import Grade1StageSelection from "../../Components/Grade1/StageSelection.vue";
    import Grade2StageSelection from "../../Components/Grade2/StageSelection.vue";
    import Grade3StageSelection from "../../Components/Grade3/StageSelection.vue";
    import UserProfileCustomization from "../../Components/container/UserProfileCustomization.vue";
    import useStageForm from "../../Composables/useStageForm";
    import { usePlayButtonSound } from "../../Composables/usePlayButtonSound";
    import JoinQuizContainer from "../../Components/container/JoinQuizContainer.vue";
    import axios from "axios";
    import LoadingContainer from "../../Components/container/LoadingContainer.vue";
    import LeaderboardContainer from "../../Components/container/LeaderboardContainer.vue";
    import Swal from "sweetalert2";

    const props = defineProps({
        gradeLevel: Object,
        categoryParam: String,
        joinQuizParam: Boolean,
        lesson_progress: [Array, Object],
        total_star: Number,
        username: String,
        profile_pic: String,
        geometryStars: Number,
        numberStars: Number,
        student_id: Number
    });

    console.log("gradeLevel: ", props.gradeLevel.name);
    const {t} = useI18n();
    // console.log("Translate: ", t('grade1.geometryMeasurement.stage1.intro'));

    const quizBtn = '/images/common/buttons/quizBtn.png';
    const quizBtnNotif = '/images/common/buttons/quizBtn-notif.png';
    const rankBtn = '/images/common/buttons/rankBtn.png';
    const backBtn = '/images/common/buttons/backBtn.png';
    const logo = '/images/common/logo/mathtatag-logo.png';
    const defaultAvatar = '/images/common/default-profile.jpg'
    const geometryMeasurementbanner = '/images/common/stage-selection/geometry-shapes-banner.png';
    const numberOperationBanner = '/images/common/stage-selection/number-operations-banner.png';
    const numberOperation_category = '/images/common/container/numberOperation-category.png';
    const geometryMeasurement_category = '/images/common/container/geometryMeasurement-category.png'; 
    const quizArena_category = '/images/common/container/quizArena-category.png';
    const starContainer = '/images/common/container/star-container.png';
    const selectBtn = '/images/common/buttons/selectBtn.png';
    const exitBtn = '/images/common/buttons/exitBtn.png';
    

    const ana_npc = '/images/common/npc/ana-welcoming.png';
    const joinBtn = '/images/common/buttons/joinBtn.png';
    const crossBtn = '/images/common/buttons/crossBtn.png';
    const viewQuizBtn = '/images/common/buttons/view-btn.png';

    const default_background = '/images/common/backgrounds/landPage-bg.png'
    const numberOperations_bg = '/images/common/backgrounds/number-operations-bg.png';
    const geometryMeasurement_bg = '/images/common/backgrounds/geometry-measurement-bg.png'
    const background = ref(default_background);

    const {playButton} = usePlayButtonSound();

    const selectedCategory = ref('');
    const banner = ref('');


    const handleCategorySelection = (category) => {
        playButton();
        selectedCategory.value = category;

        if(selectedCategory.value === 'geometryMeasurement'){
            banner.value = geometryMeasurementbanner;
            background.value = geometryMeasurement_bg;
        }else{
            banner.value = numberOperationBanner;
            background.value = numberOperations_bg;
        }
    }

    const goToMenu = () => {
        playButton();
        selectedCategory.value = null;
        background.value = default_background;
    }

    const stageName = ref('');
    const stageStatus = ref('');
    const stageCategory = ref('');
    const handleStageSelect = (stage_name, status, category) => {
        playButton();
        stageName.value = stage_name;
        stageStatus.value = status;
        stageCategory.value = category;

        console.log("Selected Stage Status: ", stageStatus.value);
        console.log("Selected Stage Name: ", stageName.value);

        router.visit(route('stage.index', {
            stageName: stageName.value,
            stageStatus: stageStatus.value,
            stageCategory: stageCategory.value
        }));
    }

    const isViewProfile = ref(false);
    const {getStudentInfo} = useStageForm();
    const student_info = ref({});
    const stageProgress = ref({});

    const viewProfile = async () => {
        playButton();
        try {
            const data = await getStudentInfo();
            student_info.value = data.studentInfo;
            stageProgress.value = data.stageProgress;
            isViewProfile.value = true;
            console.log("Student Info: ", student_info.value);
        } catch (error) {
            console.log("Error getting studentInfo: ", error);
        }

    }

    const closeViewProfile = () => {
        playButton();
        isViewProfile.value = false
    }

    const leaderboardData = ref(null);
    const isViewLeaderboard = ref(false);
    const viewLeaderboard = async () => {
        playButton();

        isLoading.value = true;
        loadingStatus.value = null;

        try {
            const response = await axios.get(route('student.getLeaderboardData'));

            if(response.data){
                leaderboardData.value = response.data;
                isViewLeaderboard.value = true;
                console.log("Response leaderboardData: ", leaderboardData.value);
            }

        } catch (error) {
            console.log("Error getting leaderboarData: ", error)
        }finally{
            setTimeout(() => {
                isLoading.value = false;
            }, 2500);
        }

    }


    const closeLeaderboard = () => {
        playButton();
        isViewLeaderboard.value = false;
    }




    const isJoinQuiz = ref(false);
    const quizHistory = ref([]);
    const latestUnfinishedQuiz = ref({});
    const isLoading = ref(false);
    const loadingStatus = ref(null);

    async function openQuizSection(){
        isJoinQuiz.value = true;
        loadingStatus.value = null;
        isLoading.value = true;
        //fetch data for quiz history

        try {
            const response = await axios.get(route('quiz_session.getRecordHistory'));

            if(response.data){
                quizHistory.value = response.data.history;
                latestUnfinishedQuiz.value = response.data.unfinished_quiz;

                console.log("Quiz history: ", quizHistory.value);
                console.log("unfinished quiz: ",latestUnfinishedQuiz.value);
            }

        } catch (error) {
            console.log("Error fetching quiz history data: ", error);
        }finally{
            setTimeout(()=>{
                isLoading.value = false;
            },1500)
        }

    }


    const joinCode = ref('');

    // When student enters code
    async function handleJoinQuiz() {

        if(!joinCode.value){
            Swal.fire({
                title: 'Please enter a join code',
                text: 'Get join code first to join quiz.',
                icon: 'error',
                confirmButtonText: 'OK'
            });

            return;
        }


        try {
            // Step 1: Verify the join code, time, status and attempt
            const response  = await axios.post(route('quiz_session.verifyCode'), {
                joinCode: joinCode.value
            });

            if (response.data.session_id) {

                await Swal.fire({
                    title: 'Joining Quiz...',
                    text: 'Redirecting to your quiz, please wait.',
                    icon: 'success',
                    showConfirmButton: false, 
                    timer: 2000,              
                    didOpen: () => {
                        Swal.showLoading();   // show spinner
                    }
                });

                // redirect after delay
                router.visit(route('quiz_session.play', { session_id: response.data.session_id }));
            }

        } catch (err) {
            console.log("error: ", err);

            joinCode.value = '';

            const message =
                err.response?.data?.error ||
                err.response?.data?.message ||
                'Failed to join quiz. Please try again later.';

            // Step 4: Show SweetAlert error popup
            Swal.fire({
                title: 'Cannot Join Quiz',
                text: message,
                icon: 'error',
                confirmButtonText: 'OK'
            });
        }

    }





    // const profilePic = ref(defaultAvatar);
    onMounted(()=>{

        window.bgm.volume = 0.5;
        console.log("Progress: ", props.lesson_progress);

        console.log("Avatar: ", props.profile_pic);

        if(props.categoryParam){
            selectedCategory.value = props.categoryParam;

            if(props.categoryParam === 'geometryMeasurement'){
                banner.value = geometryMeasurementbanner;
            }else{
                banner.value = numberOperationBanner;
            }
        }

        // if(props.profile_pic){
        //     profilePic.value = `/storage/${props.profile_pic}`;
        // }
    });

    const exitIcon = '/images/common/npc/exit-icon.png';
    const logout = async () => {
        playButton();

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



        loadingStatus.value = "Logout"
        isLoading.value = true;

        setTimeout(()=>{
            isLoading.value = false;
            router.post(route('user.logout'));
        }, 2000);
    }

    
    



</script>