<template>
    <TeacherLayout :username="props.username" :profile_pic="props.profile_pic" :tab-name="tabName">


        

        <div class="p-5">

            <span class="w-full flex justify-center text-[28px] font-bold" style="color: #009B5A;">
                {{ props.grade_level }} - {{ props.section }}
            </span>

            <div class="w-full flex items-center mt-5">
            
                <div class="w-full flex justify-start">
                    <TextInput
                            placeholder="Search..."
                            v-model="searchInput"
                    />
                </div>
                <div class="w-full flex justify-end gap-5">

                    <button 
                        class="border rounded-lg text-white font-bold flex gap-x-2 px-5 py-2 cursor-pointer" style="background-color: #005C9B;"
                        @click="modalAction('open')"
                    >   
                        <img :src="userAddIcon" alt="" class="object-contain w-5 h-auto">
                        Add Student
                    </button>

                    <form @submit.prevent="submitStudentImport" enctype="multipart/form-data">

                        <input type="file" class="hidden" ref="studentFileInput" @change="onFileChangeExcel">

                        <button 
                            type="button" :disabled="importStudentForm.processing"
                            @click="openFileSelection"
                            class="border rounded-lg text-white font-bold px-3 flex gap-x-2 lg:px-5 py-2 cursor-pointer" style="background-color: #009B5A;"
                        >
                            <img :src="importStudentIcon" alt="" class="object-contain w-5 h-auto">
                            Import Student
                        </button>
                    </form>
                
                </div>
            </div>

            <div class="w-full h-full mt-5">
                <div class="overflow-y-auto max-h-[470px] border border-gray-300 rounded-xl shadow-xl">
                    <table class="w-full text-sm text-center border-collapse">
                        <thead style="background-color: #009B50;" class="text-white font-bold text-md lg:text-xl sticky top-0">
                            <tr>
                                <th class="px-4 py-2 hidden sm:table-cell">#</th>
                                <th class="px-4 py-2 hidden sm:table-cell">LRN</th>
                                <th class="px-4 py-2">Name</th>
                                <th class="px-4 py-2">Username</th>
                                <th class="px-4 py-2">Action</th>
                            </tr>
                        </thead>
                        <tbody class="bg-white">
                            <template v-if="finalStudentData.length">
                                <tr v-for="(student,index) in finalStudentData" :key="student.student_id">
                                    <td class="px-4 py-2 text-sm lg:text-lg text-gray-800 hidden sm:table-cell">{{index + 1}}</td>
                                    <td class="px-4 py-2 text-sm lg:text-lg text-gray-800 hidden sm:table-cell">{{ student.lrn }}</td>
                                    <td class="px-4 py-2 text-sm lg:text-lg text-gray-800 capitalize">{{ student.firstName }} {{ student.middleName ?? ' ' }} {{ student.lastName }}</td>
                                    <td class="px-4 py-2 text-sm lg:text-lg text-gray-800 hidden sm:table-cell">{{ student.username }}</td>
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
                v-if="isModalOpen"
            >

                <div class="bg-white w-[90%] sm:max-w-md md:max-w-2xl lg:max-w-4xl rounded-xl p-6 shadow-xl relative">

                    <button 
                        class="absolute top-2 right-4 text-[25px] font-bold text-gray-500 hover:text-black cursor-pointer"
                        @click="modalAction('close')"
                    >
                        &times;
                    </button>


                    <form @submit.prevent="submitForm" enctype="multipart/form-data" class="mt-5 w-full grid grid-cols-1 lg:grid-cols-2 gap-y-5 gap-x-5">
                        <div class="mb-4 flex justify-center lg:justify-start lg:col-span-2">

                            <div class="relative inline-block">
                                <img 
                                    :src="profilePic" 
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
                            placeholder="LRN"
                            v-model="form.lrn"
                            :error="form.errors.lrn"
                            required 
                            class="lg:col-span-2"
                        />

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
                            class="col-span-2"
                            required 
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


       
        <!-- <div class="fixed inset-0 bg-[rgba(0,0,0,0.5)] z-50 w-full h-full flex items-center justify-center" v-if="isLoading">
            <div class="bg-white p-6 rounded-xl shadow-lg flex flex-col gap-y-2 justify-center items-center">
                <video autoplay loop muted playsinline class="w-10 h-10">
                    <source :src="loading" type="video/webm" />
                </video>

                <span class="text-xl font-semibold">Importing...</span>
            </div>
        </div> -->


        <div class="fixed inset-0 bg-[rgba(0,0,0,0.5)] z-50 w-full h-full flex items-center justify-center" v-show="isLoading">
            <div class="bg-[#009B50] p-6 rounded-xl shadow-lg flex flex-col gap-y-2 justify-center items-center">
                <video autoplay loop muted playsinline class="w-10 h-10">
                    <source :src="loading" type="video/webm" />
                </video>

                <span class="text-xl font-semibold text-white">Importing...</span>
            </div>
        </div>
       

    </TeacherLayout>
</template>

<script setup>

    import TeacherLayout from '../../Layouts/TeacherLayout.vue';
    import TextInput from '../../Components/Forms/TextInput.vue';
    import { onMounted, ref, watch } from 'vue';
    import LoadingContainer from '../../Components/container/LoadingContainer.vue';
    import LoadingContainer2 from '../../Components/container/LoadingContainer2.vue';
    import { router, useForm } from '@inertiajs/vue3';
    import { route } from 'ziggy-js';
    import Swal from 'sweetalert2';

    const tabName = "My Students"
    const defaultAvatar = '/images/common/default-profile.jpg'
    const cameraIcon = '/icons/camera-icon.svg';
    const loading = '/images/common/gif/loading2.webm';


    const deleteBtnIcon = '/icons/deleteBtn.png';
    const editBtnIcon = '/icons/editBtn.png';

    const userAddIcon = '/icons/user-add.svg';
    const importStudentIcon = '/icons/import-icon.svg';


    const props = defineProps({
        username: String,
        profile_pic: String,
        grade_levels: [Array, Object],
        students: [Array, Object],
        grade_level: String,
        section: String
    });


    const form = useForm({
        lrn: '',
        firstName: '',
        middleName: '',
        lastName: '',
        profile_pic: null
    });


    const isEdit = ref(false);
    const student_id = ref(0);
    const openEditStudentModal = async (id) =>{
        try {
            const response = await axios.get(route('teacher.editStudent', id));

            console.log("student datass: ", response.data);
            const result = response.data;

            form.lrn = result.lrn;
            form.firstName = result.firstName;
            form.middleName = result.middleName;
            form.lastName = result.lastName;

            console.log("Profile Pic: ", profilePic.value);
            if(result.profile_pic){
                form.profile_pic = null;
                
                profilePic.value = `/storage/${result.profile_pic}`;
            }else{
                form.profile_pic = null;
                profilePic.value = defaultAvatar;
            }
            
            console.log("Profile Pic: ", profilePic.value);
            student_id.value = id;
            isEdit.value = true;
            isModalOpen.value = true;
            

        } catch (error) {
            profilePic.value = defaultAvatar;
            console.log("Error getting student data: " , error);
        }
    }


    
    const profilePic = ref(defaultAvatar);

    const onFileChange = (event) => {
        const file = event.target.files[0]
        if (file) {
            profilePic.value = URL.createObjectURL(file)
            form.profile_pic = file;
        } else {
            profilePic.value = defaultAvatar
            form.profile_pic = null;
        }
    }


    function storeStudent(){
        
        form.post(route('teacher.storeStudent'), {

            onSuccess: () => {
                form.reset();
                isModalOpen.value = false;
                console.log("Successfully added student!");
            },
            onError: (errors) => {
                console.error('Validation errors:', errors); // Inspect the errors
            },
            onFinish: () => {
                console.log('Form request finished');
            },
            onBefore: () => {
                console.log('Submitting...');
            }
        });
    
    }

    
    function updateStudent(id){
        form
        .transform(data => ({ ...data, _method: 'put' }))
        .post(route('teacher.updateStudent', id),{
             onSuccess: () => {
                form.reset();
                isModalOpen.value = false;
                isEdit.value = false;
                console.log("Successfully Updated student!");
            },
            onError: (errors) => {
                console.error('Validation errors:', errors); // Inspect the errors
            },
            onFinish: () => {
                console.log('Form request finished');
            },
            onBefore: () => {
                console.log('Submitting update...');
            }
        })
    }


    function submitForm(){
        if(isEdit.value){
            updateStudent(student_id.value);
        }else{
            storeStudent();
        }
    }


    const finalStudentData = ref([...props.students]);
    watch(
        () => props.students,
        (newVal) => {
            finalStudentData.value = [...newVal];
        }
    );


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



    const isModalOpen = ref(false);
    const modalAction = (action) => {
        if(action === 'open'){
            isModalOpen.value = true;
        }else{
            isModalOpen.value = false;
        }
    }


    onMounted(()=>{
        console.log("Students: ", props.students);
        window.bgm.muted = true;
    });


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
    const submitStudentImport = () => {

        isLoading.value = true;
    
        importStudentForm.post(route('teacher.importStudent'),{
            onSuccess: () => {
                isLoading.value = false;
                console.log("successfully import the student file");
            },
            onError: (errors) => {
                console.error('Validation errors:', errors);
                alert('Student import error: ', errors); 
            },
            onFinish: () => {
                setTimeout(() => {
                    isLoading.value = false;
                    console.log('Form request finished');
                }, 2000);
            }
        });
    }



    const destroyStudent = async (id) => {

        const result = await Swal.fire({
            title: 'Are you sure?',
            text: "This will permanently delete the student.",
            icon: 'warning',
            showCancelButton: true,
            confirmButtonColor: '#d33',
            confirmButtonText: 'Delete',
            cancelButtonText: 'Cancel'
        });

        if (!result.isConfirmed){
            return;
        }

        router.delete(route('teacher.destroyStudent', id), {
            preserveScroll: true,
            onSuccess: () => {
                console.log("Student deleted successfully!")
            },
            onError: (errors) => {
                console.error("Error deleting teacher", errors)
            }
        });
    }



</script>