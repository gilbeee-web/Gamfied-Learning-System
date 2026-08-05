<template>
    <AdminLayout 
        tab-name="Grade Level & Section" 
        :username="props.username" 
        :profile-pic="props.profilePic ? `/storage/${props.profilePic}` : defaultAvatar"
    >

        <div class="w-full p-5">   
            
            <form @submit.prevent="submit" class="w-full bg-white shadow-md p-5">
                <div>
                    <h1 class="text-[26px] py-5 font-bold" style="color: #469E64;">Add Section</h1>
                </div>
                
                <div class="w-full flex gap-x-3 items-center">
                    <select v-model="form.grade_level_id" class="w-full border rounded-lg text-md px-2 py-2 lg:px-3 lg:py-2 font-bold">
                        <option value="">Grade Level</option>
                        <option v-for="grade_level in props.grade_level" :value="grade_level.id">{{grade_level.name}}</option>
                    </select>

                    <TextInput placeholder="Section Name" v-model="form.name" class="w-full"/>
                </div>
                
                <!-- <input type="text" placeholder="Section" v-model="form.name" class="w-full mt-5 p-4 bg-white border rounded-xl" required> -->
                
                <button 
                    type="submit" 
                    class="border rounded-lg text-white font-bold px-5 py-2 cursor-pointer mt-5" style="background-color: #005C9B;"
                >
                    Submit
                </button>
            </form>

            <div class="w-full h-full mt-10">

                <form @submit.prevent="filterSection" class="flex gap-x-3 lg:gap-x-5">
                    <select 
                        class="border rounded-lg text-md px-2 py-2 lg:px-5 lg:py-3 bg-white font-bold" 
                        v-model="selectedFilterGradeLevel" 
                        @change="fetchSection"
                    >
                        <option :value="null" disabled>Grade Level</option>
                        <option value="">All</option>
                        <option v-for="grade_level in grade_level" :value="grade_level.id">{{grade_level.name}}</option>
                    </select>

                    <select 
                        class="border rounded-lg text-md px-2 py-2 lg:px-5 lg:py-3 bg-white font-bold"
                        v-model="selectedFilterSection"
                        @change="filterSection"
                    >
                        <option :value="null" disabled>Sections</option>
                        <option value="">All</option>
                        <option v-for="section in sections" :key="section.id" :value="section.id">{{section.name}}</option>
                    </select>
                </form>

                <div class="max-h-[300px] overflow-y-auto border border-gray-300 rounded-xl shadow-xl mt-5">
                    <table class="w-full text-sm text-center border-collapse">
                        <thead style="background-color: #469E64;" class="sticky top-0 text-white font-bold text-md lg:text-xl">
                            <tr>
                                <th class="px-4 py-2">Grade Level</th>
                                <th class="px-4 py-2">Section</th>
                                <th class="px-4 py-2">Adviser</th>
                                <th class="px-4 py-2">Action</th>
                            </tr>
                        </thead>
                        <tbody class="bg-white shadow-md">
                            <template v-if="props.grade_levelSec && props.grade_levelSec.length > 0">
                                <tr v-for="gradeLevelSec in props.grade_levelSec" :key="gradeLevelSec.id">
                                    <td class="px-4 py-2 text-sm lg:text-lg text-gray-800 hidden sm:table-cell">{{ gradeLevelSec.gradeLevelName }}</td>
                                    <td class="px-4 py-2 text-sm lg:text-lg text-gray-800">{{ gradeLevelSec.sectionName }}</td>
                                    <td class="px-4 py-2 text-sm lg:text-lg text-gray-800">{{ gradeLevelSec.adviser_name ?? '__' }} </td>
                                    <td class="py-2 text-sm lg:text-lg text-gray-800">
                                        <button>
                                            <img :src="editBtnIcon" @click="openEditModal(gradeLevelSec.section_id)" alt="Edit Button" class="w-5 h-5 lg:w-7 lg:h-7 object-contain cursor-pointer" />
                                        </button>
                                        <button class="ml-2 lg:ml-5" @click="destroySection(gradeLevelSec.section_id)">
                                            <img :src="deleteBtnIcon"  alt="Delete Button" class="w-5 h-5 lg:w-7 lg:h-7 object-contain cursor-pointer" />
                                        </button>
                                    </td>
                                </tr>
                            </template>

                            <tr v-else>
                                <td colspan="5" class="text-center py-4 text-gray-500 text-[34px] font-extrabold">
                                    No Data found.
                                </td>
                            </tr>
                        </tbody>
                    </table>
                </div>
            </div>

            <div class="fixed inset-0 bg-[rgba(0,0,0,0.5)] z-50 flex overflow-y-auto items-center pt-25 pb-5 lg:items-start justify-center lg:py-10" v-if="isEdit">
                <div class="bg-white w-[90%] sm:max-w-md md:max-w-2xl lg:max-w-4xl rounded-xl p-6 shadow-xl relative">

                    <button 
                        class="absolute top-2 right-4 text-[25px] font-bold text-gray-500 hover:text-black cursor-pointer"
                        @click="closeEditModal"
                    >
                        &times;
                    </button>

                    <form @submit.prevent="submit" class="w-full">
                        <div>
                            <h1 class="text-[26px] py-5 font-bold" style="color: #469E64;">{{isEdit? 'Edit Grade level and Section' :'Add Section' }}</h1>
                        </div>
                        
                        <div class="w-full flex gap-x-3 items-center">
                            <select v-model="form.grade_level_id" class="w-full border rounded-lg text-md px-2 py-2 lg:px-3 lg:py-2 font-bold">
                                <option value="">Grade Level</option>
                                <option v-for="grade_level in props.grade_level" :value="grade_level.id">{{grade_level.name}}</option>
                            </select>

                            <TextInput placeholder="Section Name" v-model="form.name" class="w-full"/>
                        </div>
                        
                        
                        <button 
                            type="submit" 
                            class="border rounded-lg text-white font-bold px-5 py-2 cursor-pointer mt-5" style="background-color: #005C9B;"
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


import { route } from 'ziggy-js';
import { router, useForm } from '@inertiajs/vue3';
import AdminLayout from '../../Layouts/AdminLayout.vue';
import { defineProps, onMounted, ref } from 'vue';
import TextInput from '../../Components/Forms/TextInput.vue';
import axios from 'axios';
import Swal from 'sweetalert2';


const deleteBtnIcon = '/icons/deleteBtn.png';
const editBtnIcon = '/icons/editBtn.png';

const isEdit = ref(false);


const openEditModal = async (id) => {
    isEdit.value = true;

    form.section_id = id;

    try {
        const response = await axios.get(route('admin.editGradeLevelAndSection'), { params: { section_id: id } });
        const result = response.data;
        console.log("teacher data: ", result);

        form.grade_level_id = result.grade_level_id;
        form.name = result.sectionName;

    } catch (error) {
        console.log("Error getting student data: " , error);
    }


}


const closeEditModal = () => {
    isEdit.value = false;
}

const props = defineProps({
    grade_levelSec: Array, //props for edit
    grade_level: Array, // array of grade level for selection field
    username: String,
    profilePic:String
});

const defaultAvatar = '/images/common/default-profile.jpg'
const user_profile = ref('');

    if(props.profilePic){
        user_profile.value = props.profilePic;
    }else{
        user_profile.value = defaultAvatar;
    }

const form = useForm({
    section_id: '', 
    name: '',
    grade_level_id: ''
});

const submit = () => {
    console.log("Form Submitted");

    if(!isEdit.value){
        console.log("Add");
        form.post(route('admin.storeSection'),{
            onSuccess: () => {
                form.reset();
            }
        });
    }else{
        console.log("Edit");
        form.put(route('admin.updateSection'),{
            onSuccess: () => {
                closeEditModal();
                router.reload({ only: ['grade_levelSec'] });
            }
        });
    }
}


const destroySection = async (id) => {
    const result = await Swal.fire({
            title: 'Are you sure?',
            text: "This will permanently delete the section.",
            icon: 'warning',
            showCancelButton: true,
            confirmButtonColor: '#d33',
            confirmButtonText: 'Delete',
            cancelButtonText: 'Cancel'
        });

        if (!result.isConfirmed){
            return;
        }

        router.delete(route('admin.destroySection', id), {
            preserveScroll: true,
            onSuccess: () => {
                console.log("Section deleted successfully!")
            },
            onError: (errors) => {
                console.error("Error deleting Student", errors)
            }
        });
}


const selectedFilterGradeLevel = ref(null);
const selectedFilterSection = ref(null);
const sections = ref([]);

const fetchSection = async () => {

    console.log("Filtering section...");
    

    if(!selectedFilterGradeLevel.value){
        sections.value = [];
        selectedFilterSection.value = null;
        filterSection();
        return;
    }


    try {
        const response = await axios.get(`get-section/${selectedFilterGradeLevel.value}`);

        console.log('response: ', response.data);
        sections.value = response.data;


        console.log("sections: ", sections.value);
        selectedFilterSection.value = null;
        filterSection();

    } catch (error) {
        console.log("Error fetching sections: ", error);
    }
}


const filterSection = () => {
    router.get(route('admin.sectionManagement'), {
        grade_level: selectedFilterGradeLevel.value,
        section: selectedFilterSection.value
    },
    {
      preserveState: true,
      replace: true
    }
    );
}


onMounted(()=> {
    window.bgm.muted = true;
})


 

</script>