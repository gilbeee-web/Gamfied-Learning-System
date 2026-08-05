<template>
    <TeacherLayout :username="props.username" :profile_pic="props.profile_pic" :tab-name="tabName">
        <div class="p-5">

            <span class="w-full flex justify-center text-[28px] font-bold" style="color: #009B5A;">
                {{ props.grade_level }} - {{ props.section }}
            </span>

         
            <div class="w-full flex items-center">
                <div class="w-full flex justify-se mt-5">
                    <span class="w-full flex justify-start text-[28px] font-bold" style="color: #009B5A;">
                        Class Progress Table
                    </span>
                    <TextInput
                            placeholder="Search..."
                            v-model="searchInput"
                    />
                </div>
            </div>
           


            <div class="w-full h-screen mt-5">
                <div class="overflow-hidden border border-gray-300 rounded-xl shadow-xl">
                    <table class="w-full text-sm text-center border-collapse">
                        <thead style="background-color: #009B50;" class="text-white font-bold text-md lg:text-xl sticky top-0">
                            <tr>
                                <th class="px-4 py-2 hidden sm:table-cell">Student Name</th>
                                <th class="px-4 py-2">Number & Operations</th>
                                <th class="px-4 py-2" v-if="props.grade_level === 'Grade 1'">Geometry & Measurement</th>
                                <th class="px-4 py-2">Quizzes Earned Stars</th>
                                <th class="px-4 py-2">Total Stars</th>
                                <th class="px-4 py-2">Action</th>
                            </tr>
                        </thead>
                        <tbody class="bg-white">
                            <template v-if="finalStudentDataProgress.length">
                                <tr v-for="student in finalStudentDataProgress" :key="student.id">
                                    <td class="px-4 py-2 text-sm lg:text-lg text-gray-800 hidden sm:table-cell">{{ student.student_name }}</td>
                                    <td class="px-4 py-2 text-sm lg:text-lg text-gray-800">{{ student.numberOperation_progressPercent}}%</td>
                                    <td class="px-4 py-2 text-sm lg:text-lg text-gray-800" v-if="props.grade_level === 'Grade 1'">{{ student.geometryMeasurement_progressPercent}}%</td>
                                    <td class="px-4 py-2 text-sm lg:text-lg text-gray-800">{{ student.quiz_earned_star ?? 0 }}</td>
                                    <td class="px-4 py-2 text-sm lg:text-lg text-gray-800">{{ student.total_stars ?? 0 }}</td>

                                    <td class="py-2 text-sm lg:text-lg text-white">
                                        <button @click="viewStudentProgress(student.student_id)" class="cursor-pointer px-3 bg-blue-500 rounded-lg">
                                            View
                                        </button>
                                    </td>
                                </tr>
                            </template>

                            <tr v-else>
                                <td colspan="5" class="text-center py-4 text-gray-500 text-[34px] font-extrabold">
                                    No student found.
                                </td>
                            </tr>
                        </tbody>
                    </table>
                </div>
            </div>



            <div 
                class="fixed inset-0 bg-[rgba(0,0,0,0.5)] z-50 flex overflow-y-auto items-center pt-20 pb-5 lg:items-start justify-center lg:py-10" 
                v-if="isViewProgress"
            >
                <div class="bg-white w-full lg:w-[90%] sm:max-w-xl md:max-w-2xl lg:max-w-4xl rounded-xl p-6 shadow-xl relative">
                    
                    <button 
                        class="absolute top-2 right-4 text-[25px] lg:text-[40px] font-bold text-gray-500 hover:text-black cursor-pointer"
                        @click="() => {isViewProgress = false}"
                    >
                        &times;
                    </button>


                    <div class="w-full flex gap-x-20 py-5 items-center" v-if="student_info">
                        <div class="flex flex-col items-center gap-y-3">
                            <div class="relative">
                                <img 
                                    :src="profileContainer" alt="" 
                                    class="object-contain w-30 lg:w-50 h-auto cursor-pointer"
                                >

                                <div class="absolute inset-0 flex justify-center items-center">
                                    <img :src="profilePic" alt="" class="object-contain w-25 lg:w-45 h-auto rounded-full">
                                </div>
                            </div>
                        </div>


                        <div class="flex flex-1 flex-col gap-y-2">
                            <!-- username area -->
                            <div class="flex items-center gap-x-2">
                                
                                <div class="flex flex-col">
                                    <label class="text-sm lg:text-2xl font-bold ml-3">Username:</label>
                                    <div class="relative">
                                        <img :src="usernameContainer" alt="" class="object-contain w-50 lg:w-100 h-auto">
                                        <div class="absolute inset-0 flex justify-center items-center">
                                            <h1 class="text-xl lg:text-[30px] font-bold">{{ student_info.student_name }}</h1>
                                        </div>
                                    </div>
                                </div>

                            </div>
                            
                            <!-- LRN & gradlevel Section -->
                            <div class="flex flex-col gap-y-5">
                                <div class="flex flex-col">
                                    <span class="text-sm lg:text-[18px] font-bold">LRN:</span>
                                    <span class="text-lg lg:text-[24px] font-extrabold">{{ student_info.lrn }}</span>
                                </div>

                                <div class="flex flex-col gap-y-0">
                                    <span class="text-sm lg:text-[18px] font-bold">Grade Level & Section:</span>
                                    <span class="text-lg lg:text-[24px] font-extrabold">{{student_info.grade_level}} - {{ student_info.section }}</span>
                                </div>
                            </div>

                            <div class="flex gap-x-5 lg:gap-x-10 py-3">
                                <span class="text-sm lg:text-[24px] font-bold">Stage Completed: {{ student_info.lesson_completed }}</span>
                                <span class="text-sm lg:text-[24px] font-bold">Star Gained: {{ student_info.total_stars }}</span>
                            </div> 
                        </div>
                    
                    </div>
                    





                    <div class="flex gap-x-5 items-center pt-10 pb-2">
                        <button 
                            @click="switchTabProgress('geometryMeasurement')"
                            class="border rounded-lg text-white font-bold px-5 py-2 cursor-pointer bg-gray-700" 
                            :style="{backgroundColor: activeTab === 'geometryMeasurement' ? '#009B50' : '#d3d3d3',}"
                        >
                        
                            Geometry & Measurement
                        </button>

                        <button 
                            @click="switchTabProgress('numberOperation')"
                            class="border rounded-lg text-white font-bold px-5 py-2 cursor-pointer bg-gray-700" 
                            :style="{backgroundColor: activeTab === 'numberOperation' ? '#009B50' : '#d3d3d3',}"
                        >
                        
                            Number & Operations
                        </button>

                        <button 
                            @click="switchTabProgress('quizzes')"
                            class="border rounded-lg text-white font-bold px-5 py-2 cursor-pointer bg-gray-700" 
                            :style="{backgroundColor: activeTab === 'quizzes' ? '#009B50' : '#d4d4d4',}"
                        >
                            Quizzes
                        </button>
                    </div>


                    <div class="overflow-hidden border border-gray-300 rounded-xl shadow-xl">
                        <table class="w-full text-sm text-center border-collapse" v-if="!isShowQuizRecord">
                            <thead style="background-color: #009B50;" class="text-white font-bold text-md lg:text-xl">
                                <tr>
                                    <th class="px-4 py-2">Stage Name</th>
                                    <th class="px-4 py-2">Status</th>
                                    <th class="px-4 py-2">Star Earned</th>
                                    <th class="px-4 py-2">Date Completed</th>
                                </tr>
                            </thead>
                            <tbody class="bg-white">
                                <template v-if="student_progress.length">
                                    <tr v-for="progress in student_progress">
                                        <td class="px-4 py-2 text-sm lg:text-lg text-gray-800 hidden sm:table-cell">{{ progress.stage_name }}</td>
                                        <td class="px-4 py-2 text-sm lg:text-lg text-gray-800">{{ progress.status}}</td>
                                        <td class="px-4 py-2 text-sm lg:text-lg text-gray-800">{{ progress.stars_earned}}</td>
                                        <td class="px-4 py-2 text-sm lg:text-lg text-gray-800">{{ formatDate(progress.date_completed) }}</td>
                                    </tr>
                                </template>

                                <tr v-else>
                                    <td colspan="5" class="text-center py-4 text-gray-500 text-[34px] font-extrabold">
                                        No records found.
                                    </td>
                                </tr>
                            </tbody>
                        </table>


                        <table class="w-full text-sm text-center border-collapse" v-else>
                            <thead style="background-color: #009B50;" class="text-white font-bold text-md lg:text-xl">
                                <tr>
                                    <th class="px-4 py-2">Quiz Title</th>
                                    <th class="px-4 py-2">Attempt</th>
                                    <th class="px-4 py-2">Score</th>
                                    <th class="px-4 py-2">Started At</th>
                                    <th class="px-4 py-2">Completed At</th>
                                </tr>
                            </thead>
                            <tbody class="bg-white">
                                <template v-if="quizRecord.length">
                                    <tr v-for="quiz in quizRecord">
                                        <td class="px-4 py-2 text-sm lg:text-lg text-gray-800 hidden sm:table-cell">{{ quiz.quiz_title }}</td>
                                        <td class="px-4 py-2 text-sm lg:text-lg text-gray-800">Attempt #{{ quiz.attempt_number }}</td>
                                        <td class="px-4 py-2 text-sm lg:text-lg text-gray-800">{{ quiz.score_display }}</td>
                                        <td class="px-4 py-2 text-sm lg:text-lg text-gray-800">{{ formatDate(quiz.started_at) }}</td>
                                        <td class="px-4 py-2 text-sm lg:text-lg text-gray-800">{{ formatDate(quiz.completed_at) }}</td>
                                    </tr>
                                </template>

                                <tr v-else>
                                    <td colspan="5" class="text-center py-4 text-gray-500 text-[34px] font-extrabold">
                                        No records found.
                                    </td>
                                </tr>
                            </tbody>
                        </table>

                    </div>


                </div>

                
            </div>


        </div>
    </TeacherLayout>
</template>

<script setup>

    import { onMounted, watch,ref } from 'vue';
    import TeacherLayout from '../../Layouts/TeacherLayout.vue';
    import TextInput from '../../Components/Forms/TextInput.vue';


    const view_icon = '/icons/view-icon.svg';

    const tabName = "Reports"

    const props = defineProps({
        username: String,
        profile_pic: String,
        lesson_progress: [Array, Object],
        grade_level: String,
        section: String
    });

    const profileContainer = '/images/common/container/profile-container.png';
    const usernameContainer = '/images/common/container/username-container.png';

    const default_profile = '/images/common/default-profile.jpg'

    const profilePic = ref(default_profile);



    const result = ref([]);
    const student_progress = ref([]);
    const student_info = ref([]);
    const isViewProgress = ref(false);

    const quizStudentId = ref(null); //variable to able to fetch same student id to get its quiz record

    const viewStudentProgress = async (student_id) => {
        
        quizStudentId.value = student_id;

        try {
            const response = await axios.get(route('teacher.getStudentProgress', {student_id}, true));
            console.log("Student Progress Data: ", response.data);
            result.value = response.data;

            if(result.value){
                
                console.log("Geometry progress: ",  result.value.geometryProgress);
                console.log("Number progress: ", result.value.numberProgress);
                console.log("Studnet Info: ",result.value.studentInfo);
                student_progress.value = result.value.geometryProgress ?? [];
                student_info.value = result.value.studentInfo;
            }
            

            
            isViewProgress.value = true;

        } catch (error) {
            console.log("Error getting Assessment data: " , error);
        }
    
    }

    const quizRecord = ref([]);
    const isShowQuizRecord = ref(false);
    const fetchStudentQuizRecord = async () =>{

        console.log("quiz student id: ", quizStudentId.value);

        if(!quizStudentId.value){
            alert("No quiz student id");
        }

        try {
            const response = await axios.get(route('quiz_session.getRecordHistory'),{
                params: { student_id: quizStudentId.value } 
            });

            if(response.data){
                quizRecord.value = response.data.history;
                console.log("Quiz record: ", quizRecord.value);
            }
        } catch (error) {
            console.log("Error fetching quiz record of the student: ", error);
        }
    }


    const activeTab = ref('geometryMeasurement');
    const switchTabProgress = async (tab) => {

        activeTab.value = tab;

        if(activeTab.value === 'geometryMeasurement'){
            student_progress.value = result.value.geometryProgress ?? [];
            isShowQuizRecord.value = false;
        }else if(activeTab.value === 'numberOperation'){
            student_progress.value = result.value.numberProgress ?? [];
            isShowQuizRecord.value = false;
        }else{
            await fetchStudentQuizRecord();
            isShowQuizRecord.value = true;
        }
    }



    const finalStudentDataProgress = ref([...props.lesson_progress]);
    watch(
        () => props.lesson_progress,
        (newVal) => {
            finalStudentDataProgress.value = [...newVal];
        }
    );

    const searchInput = ref('');

    watch(searchInput, async (newValue) => {
        try {
            const response = await axios.get(route('teacher.reportSearch'), {
                params: { q: newValue }
            });
            finalStudentDataProgress.value = response.data;
        } catch (error) {
            console.error("Search failed:", error);
        }
    });

    onMounted(()=>{
        console.log("Student Progress: ", props.lesson_progress);
        window.bgm.muted = true;
    });


    // function formatDate(dateString) {
    //     const date = new Date(dateString);

    //     const day = String(date.getDate()).padStart(2, "0");
    //     const month = String(date.getMonth() + 1).padStart(2, "0"); // months are 0-based
    //     const year = date.getFullYear();

    //     return `${day}/${month}/${year}`;
    // }

    const formatDate = (dateTime) => {
        if (!dateTime) return '—';

        const date = new Date(dateTime);

        // Example: "October 3, 2025 - 9:00 PM"
        return date.toLocaleString('en-US', {
            month: 'long',
            day: 'numeric',
            year: 'numeric',
            hour: 'numeric',
            minute: '2-digit',
            hour12: true,
        });
    };


</script>