<template>
    <AdminLayout 
        tab-name="Teachers" 
        :username="props.username" 
        :profile-pic="props.profilePic ? `/storage/${props.profilePic}` : defaultAvatar"
    >
        <div class="p-5">
        
       
            <div class="w-full flex justify-between items-center mt-5">
                <!-- <div class="w-full flex justify-start block lg:hidden">
                    <TextInput
                            placeholder="Search..."
                            v-model="searchInput"
                    />
                </div> -->

                <div>
                    <h1 class="text-2xl font-bold">Manage Teachers</h1>
                </div>

                <div>
                    <button 
                        class="border rounded-lg text-white font-bold px-3 lg:px-5 py-2 flex gap-x-2 cursor-pointer" style="background-color: #005C9B;"
                        @click="openAddTeacherModal"
                    >
                        <img :src="userAddIcon" alt="" class="object-contain w-5 h-auto">
                        Add Teacher
                    </button>
                </div>


            </div>

            <div class="w-full flex mt-10 lg:mt-5 gap-x-3 lg:gap-x-5 items-center">

                <form @submit.prevent="filterTeacher" class="flex gap-x-3 lg:gap-x-5">
                    <select class="border rounded-lg text-md px-2 py-2 lg:px-5 lg:py-3 bg-white font-bold" v-model="filterGradeLevel" @change="fetchSection">
                        <option :value="null" disabled>Grade Level</option>
                        <option value="">All</option>
                        <option v-for="grade_level in grade_levels" :value="grade_level.id">{{grade_level.name}}</option>
                    </select>

                    <select class="border rounded-lg text-md px-2 py-2 lg:px-5 lg:py-3 bg-white font-bold" v-model="filterSection" @change="filterTeacher">
                        <option :value="null" disabled>Sections</option>
                        <option value="">All</option>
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
                        <thead style="background-color: #469E64;" class="text-white font-bold text-md lg:text-xl sticky top-0">
                            <tr>
                            <th class="px-4 py-2">Name</th>
                            <th class="px-4 py-2">Username</th>
                            <th class="px-4 py-2">Grade Level</th>
                            <th class="px-4 py-2">Section</th>
                            <th class="px-4 py-2">Action</th>
                            </tr>
                        </thead>
                        <tbody class="bg-white">
                            <template v-if="finalTeacherData && finalTeacherData.length">
                                <tr v-for="teacher in finalTeacherData" :key="teacher.id" >
                                    <td class="px-4 py-2 text-sm lg:text-lg text-gray-800">{{ teacher.firstName }} {{ teacher.middleName ?? " " }} {{ teacher.lastName }}</td>
                                    <td class="px-4 py-2 text-sm lg:text-lg text-gray-800">{{ teacher.username }}</td>
                                    <td class="px-4 py-2 text-sm lg:text-lg text-gray-800">{{ teacher.grade_level }}</td>
                                    <td class="px-4 py-2 text-sm lg:text-lg text-gray-800"> {{ teacher.section }}</td>
                                    <td class="py-2 text-sm lg:text-lg text-gray-800">
                                        <button>
                                            <img :src="editBtnIcon" @click="openEditTeacherModal(teacher.teacher_id)" alt="Edit Button" class="w-5 h-5 lg:w-7 lg:h-7 object-contain cursor-pointer" />
                                        </button>
                                        <button class="ml-2 lg:ml-5">
                                            <img :src="deleteBtnIcon" @click="destroyTeacher(teacher.teacher_id)" alt="Delete Button" class="w-5 h-5 lg:w-7 lg:h-7 object-contain cursor-pointer" />
                                        </button>
                                    </td>
                                </tr>
                            </template>

                            <tr v-else>
                                <td colspan="5" class="text-center py-4 text-gray-500 text-[34px] font-extrabold">
                                    No teachers found.
                                </td>
                            </tr>
                        </tbody>
                    </table>
                </div>
            </div>



            <div class="fixed inset-0 bg-[rgba(0,0,0,0.5)] z-50 flex overflow-y-auto items-center pt-25 pb-5 lg:items-start justify-center lg:py-10" v-if="teacherModalForm">

                <div class="bg-white w-[90%] sm:max-w-md md:max-w-2xl lg:max-w-4xl rounded-xl p-6 shadow-xl relative">

                    <button 
                        class="absolute top-2 right-4 text-[25px] font-bold text-gray-500 hover:text-black cursor-pointer"
                        @click="closeAddTeacherModal"
                    >
                        &times;
                    </button>

                    <div class="mt-5 flex items-center">
                        <h1 class="w-full text-2xl font-bold font-berlin" style="color:#005C9B">{{isEdit? 'Edit Teacher' :'Add Teacher' }}</h1>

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

                

                    <form @submit.prevent="saveTeacherData" enctype="multipart/form-data" class="mt-5 w-full grid grid-cols-1 lg:grid-cols-2 gap-y-5 gap-x-5" v-show="!editCredentialsForm">


                        <div class="mb-4 flex justify-center lg:justify-start lg:col-span-2">

                        <div class="relative inline-block">
                                <img 
                                    :src="profilePic ? profilePic : defaultAvatar" 
                                    alt="" 
                                    class="h-20 w-20 rounded-full object-cover cursor-pointer"
                                    @click="$refs.fileInput.click()"
                                >

                                <div class="absolute bottom-0 right-0 translate-x-1/4 translate-y-1/4 bg-white rounded-full p-1 shadow">
                                    <img :src="cameraIcon" alt="" class="h-5 w-5 object-contain">
                                </div>
                            </div>


                            <input type="file" @change="onFileChange" class="hidden" ref="fileInput"  />
                            <p v-if="form.errors.profile_pic" class="text-red-500 text-sm">{{ form.errors.profile_pic }}</p>
                        </div>
                        
                        <TextInput
                            placeholder="First Name"
                            v-model="form.firstName"
                            :error="form.errors.firstName"
                            required 
                        />

                        <TextInput
                            placeholder="Middle Name (optional)"
                            v-model="form.middleName"
                            :error="form.errors.middleName"
                            required 
                        />

                        <TextInput
                            placeholder="Last Name"
                            v-model="form.lastName"
                            :error="form.errors.lastName"
                            class="lg:col-span-2"
                            required 
                        />
                        
                        
                        <div class="w-full">
                            <select v-model="form.grade_level_id" id="grade_level" @change="fetchSection" class="w-full border rounded-lg text-md px-2 py-2 lg:px-5 lg:py-3 font-bold">
                                <option value="" disabled>Grade Level</option>
                                
                                <option v-for="grade_level in grade_levels" :value="grade_level.id">{{grade_level.name}}</option>
                            </select>
                            <p v-if="form.errors.grade_level_id" class="text-red-500 text-sm">{{ form.errors.grade_level_id }}</p>
                        </div>
                        
                        <div class="w-full">
                            <select v-model="form.section_id" id="section" class="w-full border rounded-lg text-md px-2 py-2 lg:px-5 lg:py-3 font-bold">
                                <option value="" disabled>Section</option>
                                <option v-for="section in sections" :key="section.id" :value="section.id">{{section.name}}</option>
                            </select>
                            <p v-if="form.errors.section_id" class="text-red-500 text-sm">{{ form.errors.section_id }}</p>
                        </div>
                        
                    
                        
                
                        <TextInput
                            v-if="!isEdit"
                            placeholder="Username"
                            v-model="form.username"
                            class="lg:col-span-2"
                            :error="form.errors.username"
                            required 
                        />

                        <TextInput
                            v-if="!isEdit"
                            placeholder="Password"
                            v-model="form.password"
                            type="password"
                            :error="form.errors.password"
                            required 
                        />
                        
                        
                        
                        <TextInput
                            v-if="!isEdit"
                            placeholder="Confirm Password"
                            v-model="form.password_confirmation"
                            type="password"
                            :error="form.errors.password_confirmation"
                            required 
                        />

                        <!-- <div>
                            <input type="text" placeholder="Confirm Password" v-model="form.password_confirmation" class="my-5 w-full p-4 bg-white border rounded-xl" required>
                            <p v-if="form.errors.password_confirmation" class="text-red-500 text-sm">{{ form.errors.password_confirmation }}</p>
                        </div> -->

                        <button 
                            type="submit" 
                            class="mt-5 px-5 py-2 lg:px-10 lg:py-3 border rounded-xl cursor-pointer text-white font-bold lg:col-span-2"
                            style="background-color: #0080D7;"
                        >
                            Submit
                        </button>

                    </form>


                    <form @submit.prevent="saveCredentials" class="mt-5 w-full grid grid-cols-1 lg:grid-cols-2 gap-y-5 gap-x-5" v-show="isEdit && editCredentialsForm">
                        <TextInput
                            placeholder="Username"
                            v-model="credentialsForm.username"
                            :error="credentialsForm.errors.username"
                            required 
                        />

                        <TextInput
                            placeholder="Current Password"
                            v-model="credentialsForm.current_password"
                            type="password"
                            :error="credentialsForm.errors.current_password"
                            required
                        />

                        <TextInput
                            placeholder="New Password"
                            v-model="credentialsForm.new_password"
                            type="password"
                            :error="credentialsForm.errors.new_password"
                        />

                        <TextInput
                            placeholder="Confirm New Password"
                            v-model="credentialsForm.new_password_confirmation"
                            type="password"
                        />
                        <button 
                            type="submit" 
                            class="mt-5 px-5 py-2 lg:px-10 lg:py-3 border rounded-xl cursor-pointer text-white font-bold lg:col-span-2"
                            style="background-color: #0080D7;"
                        >
                            Submit
                        </button>
                    </form>
                </div>
            </div>
        </div> 
    </AdminLayout>
</template>

<script setup>
import { ref,defineProps, watch, onMounted } from 'vue';
import AdminLayout from '../../Layouts/AdminLayout.vue';
import useTeacherForm from '../../Composables/useTeacherForm';
import axios from 'axios';
import TextInput from '../../Components/Forms/TextInput.vue';
import { router, usePage } from '@inertiajs/vue3';
import { route } from 'ziggy-js';

const page = usePage();

const teacher_form = useTeacherForm();

const { form, credentialsForm, store, onFileChange, getTeacherData,update, profilePic, updateCredentials, destroyTeacher} = teacher_form;

const props = defineProps({
    grade_levels: Array,
    teachers: Array,
    username: String,
    profilePic:String
});

const user_profile = ref('');
const userAddIcon = '/icons/user-add.svg';


const defaultAvatar = '/images/common/default-profile.jpg'
const finalTeacherData = ref([...props.teachers]);
const deleteBtnIcon = '/icons/deleteBtn.png';
const editBtnIcon = '/icons/editBtn.png';
const cameraIcon = '/icons/camera-icon.svg';


    watch(
        () => props.teachers,
        (newVal) => {
            finalTeacherData.value = [...newVal];
        }
    );


console.log("Teachers: ", props.teachers);
console.log("Grade Levels: ", props.grade_levels);

const sections = ref([]);
const selectedGradeLevel = ref(0);
const filterGradeLevel = ref(null);
const filterSection = ref(null);

const fetchSection = async () => {

    console.log("Filtering section...");

    if(form.grade_level_id){
        selectedGradeLevel.value = form.grade_level_id;
    }else{
        selectedGradeLevel.value = filterGradeLevel.value;
    }

    console.log("Selected Grade Level: ", selectedGradeLevel.value)
    

    if(!selectedGradeLevel.value){
        sections.value = [];
        filterSection.value = null;
        filterTeacher();
        return;
    }


    try {
        const response = await axios.get(`get-section/${selectedGradeLevel.value}`);

        console.log('response: ', response.data);
        sections.value = response.data;


        console.log("sections: ", sections.value);
        filterSection.value = null;
        filterTeacher();

    } catch (error) {
        console.log("Error fetching sections: ", error);
    }
}


const teacherModalForm = ref(false);
const isEdit = ref(false);

const openAddTeacherModal = () => {
    console.log('open teacher modal');
    
    teacherModalForm.value = true;
    isEdit.value = false;

    form.reset();
}

const closeAddTeacherModal = () => {
    console.log('open teacher modal');
    form.reset();
    profilePic.value = null;
    teacherModalForm.value = false;
}

const teacher_id = ref(null);

const openEditTeacherModal = async (id) => {

    console.log("teacher_id: ", id);
    teacher_id.value = id;

    console.log("update Teacher ID: ", teacher_id.value);
    editCredentialsForm.value = false;
    const teacherData = await getTeacherData(id);
    isEdit.value = true;

    console.log("teacher data: ", teacherData);

    credentialsForm.username = teacherData.username;


    form.firstName = teacherData.firstName;
    form.middleName = teacherData.middleName;
    form.lastName = teacherData.lastName;

    
    form.grade_level_id = teacherData.grade_level_id;
    form.section_id = teacherData.section_id;
    if(teacherData.profilePic){
        console.log("Profile pic edit: ", teacherData.profilePic);
        profilePic.value = `/storage/${teacherData.profilePic}` 
    }
   
    await fetchSection();

    teacherModalForm.value = true;
}


const saveTeacherData = () => {

    console.log("Form before submit:", JSON.parse(JSON.stringify(form)));


    if(isEdit.value){
        update(teacher_id.value, () => {
            teacherModalForm.value = false;
        });
    }else{
        store(() => {
            teacherModalForm.value = false;
        });
    }
}


const saveCredentials = () => {
    updateCredentials(teacher_id.value, () => {
        editCredentialsForm.value = false;
        teacherModalForm.value = false;
    })
}


const editCredentialsForm = ref(false); 
const showEditCredentials = () => {
    editCredentialsForm.value = true;
}


const showEditPersonalInfo = () => {
    editCredentialsForm.value = false;
}


const filterTeacher = () => {
    router.get(route('admin.teacherIndex'), {
        grade_level: filterGradeLevel.value,
        section: filterSection.value
    },
    {
      preserveState: true,
      replace: true
    }
    );
}

const searchInput = ref("");


watch(searchInput, async (newValue) => {
    try {
        const response = await axios.get(route('admin.searchTeacher'), {
            params: { q: newValue }
        });
        finalTeacherData.value = response.data;
    } catch (error) {
        console.error("Search failed:", error);
    }
});

onMounted(()=> {
    window.bgm.muted = true;
})





</script>