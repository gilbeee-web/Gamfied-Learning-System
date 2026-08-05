<template>

    <AdminLayout 
        tab-name="Students" 
        :username="props.username" 
        :profile-pic="props.profilePic ? `/storage/${props.profilePic}` : defaultAvatar"
    > 


        <div class="p-5">
            <div class="w-full flex justify-between items-center mt-5">
            
                <div>
                    <h1 class="text-2xl font-bold">Manage Students</h1>
                </div>

                <div class="flex gap-5">

                    <button 
                        class="border rounded-lg text-white font-bold px-5 py-2 flex gap-x-2 cursor-pointer" style="background-color: #005C9B;"
                        @click="openAddStudentModal"
                    >
                        <img :src="userAddIcon" alt="" class="object-contain w-5 h-auto">
                        Add Student
                    </button>

                    <form @submit.prevent="submitStudentImport" enctype="multipart/form-data">

                        <input type="file" class="hidden" ref="studentFileInput" @change="onFileChangeExcel">

                        <button 
                            type="button" :disabled="importStudentForm.processing"
                            @click="openFileSelection"
                            class="border rounded-lg text-white font-bold px-3 lg:px-5 py-2 flex gap-x-2 cursor-pointer" style="background-color: #009B5A;"
                        >
                            <img :src="importStudentIcon" alt="" class="object-contain w-5 h-auto">
                            Import Student
                        </button>
                    </form>
                
                </div>
            </div>


            <div class="w-full flex mt-10 lg:mt-5 gap-x-3 lg:gap-x-5 items-center">

                <form @submit.prevent="filterStudent" class="flex gap-x-3 lg:gap-x-5">
                    <select class="border rounded-lg text-md px-2 py-2 lg:px-5 lg:py-3 bg-white font-bold" v-model="filterGradeLevel" @change="fetchSection">
                        <option :value="null" disabled>Grade Level</option>
                        <option :value="null" >All</option>
                        <option v-for="grade_level in grade_levels" :value="grade_level.id">{{grade_level.name}}</option>
                    </select>

                    <select class="border rounded-lg text-md px-2 py-2 lg:px-5 lg:py-3 bg-white font-bold" v-model="filterSection" @change="filterStudent">
                        <option :value="null">Sections</option>
                        <option v-for="section in sections" :key="section.id" :value="section.id">{{section.name}}</option>
                    </select>
                </form>
                

                <div class="w-full flex justify-end">
                    <TextInput
                            placeholder="Search..."
                            v-model="searchInput"
                            class="hidden lg:block"
                    />
                </div>
            </div>




            <div class="w-full h-full mt-5">
                <div class="overflow-y-auto max-h-[470px] border border-gray-300 rounded-xl shadow-xl">
                    <table class="w-full text-sm text-center border-collapse">
                        <thead style="background-color: #009B50;" class="text-white font-bold text-md lg:text-xl sticky top-0">
                            <tr>
                                <th class="px-4 py-2 hidden sm:table-cell">LRN</th>
                                <th class="px-4 py-2">Name</th>
                                <th class="px-4 py-2">Username</th>
                                <th class="px-4 py-2">Grade Level</th>
                                <th class="px-4 py-2">Section</th>
                                <th class="px-4 py-2">Action</th>
                            </tr>
                        </thead>
                        <tbody class="bg-white">
                            <template v-if="finalStudentData && finalStudentData.length">
                                <tr v-for="student in finalStudentData" :key="student.id">
                                    <td class="px-4 py-2 text-sm lg:text-lg text-gray-800 hidden sm:table-cell">{{ student.lrn }}</td>
                                    <td class="px-4 py-2 text-sm lg:text-lg text-gray-800">{{ student.firstName }} {{ student.middleName ?? " " }} {{ student.lastName }}</td>
                                    <td class="px-4 py-2 text-sm lg:text-lg text-gray-800 hidden sm:table-cell">{{ student.username }}</td>
                                    <td class="px-4 py-2 text-sm lg:text-lg text-gray-800">{{ student.grade_level }} </td>
                                    <td class="px-4 py-2 text-sm lg:text-lg text-gray-800"> {{ student.section }}</td>
                                    <td class="py-2 text-sm lg:text-lg text-gray-800">
                                        <button>
                                            <img :src="editBtnIcon" @click="openEditStudentModal(student.student_id)" alt="Edit Button" class="w-5 h-5 lg:w-7 lg:h-7 object-contain cursor-pointer" />
                                        </button>
                                        <button class="ml-2 lg:ml-5">
                                            <img :src="deleteBtnIcon" @click="destroyStudent(student.student_id)" alt="Delete Button" class="w-5 h-5 lg:w-7 lg:h-7 object-contain cursor-pointer" />
                                        </button>
                                    </td>
                                </tr>
                            </template>

                            <tr v-else>
                                <td colspan="6" class="text-center py-4 text-gray-500 text-[34px] font-extrabold">
                                    No student found.
                                </td>
                            </tr>
                        </tbody>
                    </table>
                </div>
            </div>


            <div class="fixed inset-0 bg-[rgba(0,0,0,0.5)] z-50 flex overflow-y-auto items-center pt-25 pb-5 lg:items-start justify-center lg:py-10" v-if="studentModalForm">

                <div class="bg-white w-[90%] sm:max-w-md md:max-w-2xl lg:max-w-4xl rounded-xl p-6 shadow-xl relative">

                    <button 
                        class="absolute top-2 right-4 text-[25px] font-bold text-gray-500 hover:text-black cursor-pointer"
                        @click="closeAddStudentModal"
                    >
                        &times;
                    </button>


                    <div class="mt-5 flex items-center">
                        <h1 class="w-full text-2xl font-bold font-berlin" style="color:#005C9B">{{isEdit? 'Edit Student' :'Add Student' }}</h1>

                        <div class="w-full flex justify-end" v-if="isEdit && !editCredentialsForm">
                            <button 
                                class="border rounded-lg text-white font-bold px-3 py-2 cursor-pointer" style="background-color: #005C9B;"
                                @click="showEditCredentials"
                                
                            >
                                Account Settings
                            </button>
                        </div>

                        
                        <div class="w-full flex justify-end" v-if="isEdit && editCredentialsForm">
                            <button 
                                class="border rounded-lg text-white font-bold px-3 py-2 cursor-pointer" style="background-color: #005C9B;"
                                @click="showEditPersonalInfo"
                                
                            >
                                Personal Info
                            </button>
                        </div>
                    </div>

                    <StudentForm 
                        v-if="!editCredentialsForm"
                        :grade_levels=grade_levels
                        :sections=sections
                        @grade-level-change="fetchSection"
                        @successSubmit="closeAddStudentModal"
                        :student-data=studentData
                    />

                    
                    <StudentCredentialForm 
                        v-if="isEdit && editCredentialsForm"
                        :student-data=studentData
                    />
                    
                

                </div>
            </div>
        </div>

        <div class="fixed inset-0 bg-[rgba(0,0,0,0.5)] z-50 w-full h-full flex items-center justify-center" v-show="isLoading">

            <div class="bg-[#009B50] p-6 rounded-xl shadow-lg flex flex-col gap-y-2 justify-center items-center">
                <video autoplay loop muted playsinline class="w-10 h-10">
                    <source :src="loading" type="video/webm" />
                </video>

                <span class="text-xl font-semibold text-white">Importing...</span>
            </div>

        </div>
        

       
    </AdminLayout>
    
</template>

<script setup>
    import AdminLayout from '../../Layouts/AdminLayout.vue';
    import { router, useForm, usePage } from '@inertiajs/vue3';
    import { defineProps,nextTick,onMounted,ref,watch } from 'vue';
    import useStudentForm from '../../Composables/useStudentForm';
    import TextInput from '../../Components/Forms/TextInput.vue';
    import StudentForm from '../../Components/Forms/Student-form.vue';
    import StudentCredentialForm from '../../Components/Forms/Student-credential-form.vue';
    import LoadingContainer2 from '../../Components/container/LoadingContainer2.vue';
    import { route } from 'ziggy-js';

    const page = usePage();

    const { getStudentData, destroyStudent } = useStudentForm();


    const props = defineProps({
        grade_levels: Array,
        students: Array,
        username: String,
        profilePic:String
    });


    const userAddIcon = '/icons/user-add.svg';
    const importStudentIcon = '/icons/import-icon.svg';
    const loading = '/images/common/gif/loading2.webm';

    const user_profile = ref('');

    if(props.profilePic){
        user_profile.value = props.profilePic;
    }else{
        user_profile.value = defaultAvatar;
    }


    const finalStudentData = ref([...props.students]);

    watch(
        () => props.students,
        (newVal) => {
            finalStudentData.value = [...newVal];
        }
    );

    const deleteBtnIcon = '/icons/deleteBtn.png';
    const editBtnIcon = '/icons/editBtn.png';
    const defaultAvatar = '/images/common/default-profile.jpg'
    // const cameraIcon = '/icons/camera-icon.svg';


    const sections = ref([]);
    const selectedGradeLevel = ref(0);

    const filterGradeLevel = ref(null);
    const filterSection = ref(null);

    const fetchSection = async (gradeLevelId) => {


        if(filterGradeLevel.value){
            selectedGradeLevel.value = filterGradeLevel.value;
        }else{
            selectedGradeLevel.value = gradeLevelId;
        }

        console.log("Selected Grade Level: " , selectedGradeLevel.value);


        if(!selectedGradeLevel.value){
            sections.value = [];
            filterSection.value = null;
            filterStudent();
            return;
        }


        try {
            const response = await axios.get(`get-section/${selectedGradeLevel.value}`);

            sections.value = response.data;


            filterSection.value = null;
            filterStudent();

            console.log(sections.value);
        } catch (error) {
            console.log("Error fetching sections: ", error);
        }
    }



    const studentModalForm = ref(false);
    const isEdit = ref(false);

    const openAddStudentModal = () => {
        console.log('open student modal');
        studentModalForm.value = true;

        studentData.value = null; // reset the props to trigger the reset form in component watch

        isEdit.value = false;

    }

    const closeAddStudentModal = () => {
        console.log('close student modal');
        studentModalForm.value = false;
        isEdit.value = false;
        editCredentialsForm.value = false;
    }


    const studentData = ref(null);
    const student_id = ref(null);
    const openEditStudentModal = async (id) => {

        console.log("student_id: ", id);
        
        const data = await getStudentData(id);

        console.log("student data: ", data);    

        student_id.value = data.student_id;
        isEdit.value = true;

        // console.log("student teacher data: ", studentData);
        studentData.value = data;
        await fetchSection(data.grade_level_id);

        studentModalForm.value = true;
    }


    const editCredentialsForm = ref(false); 
    const showEditCredentials = () => {
        editCredentialsForm.value = true;
    }


    const showEditPersonalInfo = () => {
        editCredentialsForm.value = false;
    }


    const searchInput = ref('');

    watch(searchInput, async (newValue) => {
        try {
            const response = await axios.get(route('admin.searchStudent'), {
                params: { q: newValue }
            });
            finalStudentData.value = response.data;
        } catch (error) {
            console.error("Search failed:", error);
        }
    });

    const filterStudent = () => {
        console.log("filtering student...");
        router.get(route('admin.studentIndex'), {
            grade_level: filterGradeLevel.value,
            section: filterSection.value
        },
        {
            preserveState: true,
            replace: true
        }
        );
    }


    const studentFileInput = ref(null);
    const openFileSelection = () => {
        studentFileInput.value.click();
    }

    const importStudentForm = useForm({
        studentFile: null
    });


    //accept files changes value in excel import
    const onFileChangeExcel = (event) => {
        const file = event.target.files[0]
        if (file) {
            importStudentForm.studentFile = file;
            submitStudentImport();
        } else {
            alert("Please select excel file...");
        }
    }

    const isLoading = ref(false);
    const submitStudentImport = async () => {

        
        isLoading.value = true;
        
        importStudentForm.post(route('admin.importStudent'),{
            onSuccess: () => {
                isLoading.value = false;
                resetFileInput();
                console.log("successfully import the student file");
            },
            onError: (errors) => {
                console.error('Validation errors:', errors);
                resetFileInput();
                alert('Student import error: ', JSON.stringify(errors)); 
            },
            onFinish: () => {
                setTimeout(()=>{
                    isLoading.value = false;
                    console.log('Form request finished');
                },2500);
            }
        });    
    }

    const resetFileInput = () => {
        importStudentForm.studentFile = null;           // clear form data
        if (studentFileInput.value) {
            studentFileInput.value.value = null;       // clear input element
        }
    }




    onMounted(()=>{
        window.bgm.muted = true;
    });


</script>