<template>
    <div class="fixed inset-0 bg-[rgba(0,0,0,0.5)] z-50 w-full h-full flex overflow-y-auto items-center justify-center">
        <div class="flex flex-col gap-y-5">
            <button @click="switchTab('userProfile')" class="cursor-pointer">
                <img 
                    :src="profileBtn" 
                    alt="" 
                    class="object-contain w-25 lg:w-50 h-auto"
                    :class="{ 'opacity-50': activeTab !== 'userProfile' }"
                >
            </button>
            <button @click="switchTab('stageProgress')" class="cursor-pointer">
                <img 
                    :src="progressBtn" 
                    alt="" 
                    class="object-contain w-25 lg:w-50 h-auto"
                    :class="{ 'opacity-50': activeTab !== 'stageProgress' }"
                >
            </button>
        </div>
        <div class="relative">
            <img :src="userProfileContainer" alt="" class="object-contain w-130 lg:w-220 h-auto">

            <div class="absolute top-[-1rem] right-[-1rem] z-50">
                <button @click="close" class="cursor-pointer">
                    <img :src="crossBtn" alt="" class="object-contain w-10 lg:w-15 h-auto">
                </button>
            </div>

            <div class="absolute inset-0 w-full flex justify-start items-start gap-x-10 lg:gap-x-20 px-5 lg:px-10 py-5 lg:py-10" v-if="activeTab === 'userProfile'">

                <div class="flex flex-col items-center gap-y-3">
                    <div class="relative">
                        <img 
                            :src="profileContainer" alt="" 
                            class="object-contain w-30 lg:w-60 h-auto cursor-pointer"
                        >

                        <div class="absolute inset-0 flex justify-center items-center">
                            <img :src="displayAvatar" alt="" class="object-contain max-w-25 md:max-w-20 lg:max-w-60 h-auto rounded-full">
                        </div>

                        <input type="file" @change="onFileChange" class="hidden" ref="fileInput"  />
                        <p v-if="form.errors.profile_pic" class="text-red-500 text-sm">{{ form.errors.profile_pic }}</p>

                    </div>

                    <div class="flex flex-col items-center">
                        <button  @click="$refs.fileInput.click()" v-if="isEditAvatar"> 
                            <img :src="uploadBtn" alt="" class="object-contain w-10 lg:w-20 h-auto cursor-pointer">
                        </button>

                        <button  @click="toggleEditAvatar" v-else> 
                            <img :src="editBtn" alt="" class="object-contain w-10 lg:w-20 h-auto cursor-pointer">
                        </button>

                        <span class="text-sm lg:text-lg text-white font-bold">{{ isEditAvatar ? 'Upload Avatar' : 'Change avatar' }}</span>
                    </div>
                   

                </div>

                <div class="flex flex-col flex-1" v-if="isEditAvatar">

                    <div class="flex gap-x-2 lg:gap-x-5 pb-5 items-center">
                        <button  @click="toggleEditAvatar"> 
                            <img :src="backBtn" alt="" class="object-contain w-15 lg:w-20 h-auto cursor-pointer">
                        </button>
                        <h2 class="text-xl lg:text-3xl font-bold text-center text-white flex-1">
                            Choose Your Avatar
                        </h2>
                    </div>

                    


                    <div class="grid grid-cols-3 lg:gap-4">
                        <div 
                            v-for="avatar in predefinedAvatars" 
                            :key="avatar.id"
                            class="relative cursor-pointer rounded-full p-1"
                            @click="selectAvatar(avatar.img)"
                        >
                            <img 
                                :src="avatar.img" 
                                :class="avatar.img === selectedAvatar ? 'border-blue-500' : 'border-transparent'"
                                alt="Avatar"
                                class=" w-15 lg:w-24 h-auto object-cover rounded-lg"
                            >
                        </div>
                    </div>
                </div>  

               

                <div class="flex flex-1 flex-col gap-y-2" v-else>


                    <!-- username area -->
                    <div class="flex items-center gap-x-2">
                        <form @submit.prevent="updateUsername" class="flex items-center gap-x-2">
                            <div class="flex flex-col">
                                <label class="text-sm lg:text-2xl text-white font-bold ml-3">Username:</label>
                                <div class="relative" v-if="!isUsernameEdit">
                                    <img :src="usernameContainer" alt="" class="object-contain w-50 lg:w-100 h-auto">
                                    <div class="absolute inset-0 flex justify-center items-center">
                                        <h1 class="text-xl lg:text-[30px] font-bold">{{student_info.username}}</h1>
                                    </div>
                                </div>


                                <div v-else>
                                    <input
                                        v-model="form.username"
                                        id="username"
                                        type="text"
                                        placeholder="Enter username"
                                        class="
                                        px-4 lg:px-9 py-2 lg:py-10 font-bold
                                        rounded-[50px] border-[5px] border-black shadow-md
                                        focus:border-indigo-500 focus:ring focus:ring-indigo-200
                                        bg-white w-full text-center lg:text-[30px] lg:h-[70px]
                                        "
                                    />
                                </div>
                            </div>

                        
                            <button class="mt-5 lg:mt-10" type="button" @click="editUsername" v-if="!isUsernameEdit">
                                <img :src="editBtn" alt="" class="object-contain w-10 lg:w-15 h-auto">
                            </button>

                            <button 
                                type="submit"
                                class="mt-5" 
                                v-else
                            >
                                <img :src="checkBtn" alt="" class="object-contain w-15 h-auto">
                            </button>
                        </form>
                       
                    </div>
                    
                    <!-- LRN & gradlevel Section -->
                    <div class="flex flex-col gap-y-2">
                        <div class="flex flex-col">
                            <span class="text-sm lg:text-[24px] text-white font-bold">LRN:</span>
                            <span class="text-lg lg:text-[30px] text-white font-extrabold">{{student_info.lrn}}</span>
                        </div>

                        <div class="flex flex-col gap-y-0">
                            <span class="text-sm lg:text-[24px] text-white font-bold">Grade & Section:</span>
                            <span class="text-lg lg:text-[30px] text-white font-extrabold">{{student_info.grade_level}} - {{student_info.section}}</span>
                        </div>
                    </div>

                    <div class="flex gap-x-5 lg:gap-x-10">
                        <span class="text-sm lg:text-[24px] text-white font-bold">Stage Completed: {{ student_info.stage_completed }}</span>
                        <span class="text-sm lg:text-[24px] text-white font-bold">Star Gained: {{student_info.total_star}}</span>
                    </div>

                    <div class="w-full flex justify-end lg:mt-5">
                        <button @click="switchTab('changePassword')" class="cursor-pointer">
                            <img :src="changePassBtn" alt="" class="absolute-contain w-25 lg:w-50 h-auto">
                        </button>
                    </div>
                    
                </div>
                
            </div>

            <div class="absolute top-10 left-10 z-50" v-if="activeTab === 'changePassword'">
                <button type="button" class="cursor-pointer" @click="switchTab('userProfile')">
                    <img :src="backBtn" alt="" class="object-contain w-25 lg:w-30 h-auto">
                </button>
            </div>
            
            <div class="absolute inset-0 w-full flex items-center justify-center gap-x-10 px-5 py-5" v-if="activeTab === 'changePassword'">
                <div>
                    
                    <form @submit.prevent="updatePassword" class="flex flex-col  gap-y-3">
                          
                        <div class="flex flex-col gap-y-2">
                            <label for="current_pass" class="text-lg lg:text-xl font-bold text-white">Current Password:</label>
                            <input
                                v-model="changePass_form.current_password"
                                type="password"
                                id="current_pass"
                                placeholder="Enter current password"
                                class="
                                    px-4 lg:px-9 py-2 lg:py-10 font-bold
                                    rounded-[50px] border-[5px] border-black shadow-md
                                    focus:border-indigo-500 focus:ring focus:ring-indigo-200
                                    bg-white w-full text-center lg:text-[30px] lg:h-[70px]
                                "
                            />
                            <p v-if="changePass_form.errors.current_password" class="text-red-600 text-sm">
                                {{ changePass_form.errors.current_password }}
                            </p>
                        </div>

                        <div class="flex flex-col gap-y-2">
                            <label for="new_pass" class="text-md lg:text-xl font-bold text-white">New Password:</label>
                            <input
                                v-model="changePass_form.new_password"
                                type="password"
                                id="new_pass"
                                placeholder="Enter new password"
                                class="
                                px-4 lg:px-9 py-2 lg:py-10 font-bold
                                rounded-[50px] border-[5px] border-black shadow-md
                                focus:border-indigo-500 focus:ring focus:ring-indigo-200
                                bg-white w-full text-center lg:text-[30px] lg:h-[70px]
                                "
                            />

                            <p v-if="changePass_form.errors.new_password" class="text-red-600 text-sm">
                                {{ changePass_form.errors.new_password }}
                            </p>
                        </div>

                        <div class="flex flex-col gap-y-2">
                            <label for="new_pass" class="text-md lg:text-xl font-bold text-white">Confirm Password:</label>
                            <input
                                v-model="changePass_form.new_password_confirmation"
                                type="password"
                                placeholder="Confirm new password"
                                class="
                                    px-4 lg:px-9 py-2 lg:py-10 font-bold
                                    rounded-[50px] border-[5px] border-black shadow-md
                                    focus:border-indigo-500 focus:ring focus:ring-indigo-200
                                    bg-white w-full text-center lg:text-[30px] lg:h-[70px]
                                "
                            />

                            <p v-if="changePass_form.errors.new_password_confirmation" class="text-red-600 text-sm">
                                {{ changePass_form.errors.new_password_confirmation }}
                            </p>
                        </div>
                        
                        <div class="w-full flex justify-end">
                            <button type="submit" class="cursor-pointer">
                                <img :src="doneBtn" alt="" class="object-contain w-25 lg:w-30 h-auto">
                            </button>
                        </div>
                      
                    </form>
                   
                </div>
            </div>


            <div class="absolute inset-0 w-full flex justify-start items-start gap-x-10 px-5 py-5" v-if="activeTab === 'stageProgress'">
                <div class="w-full overflow-y-auto max-h-63 lg:max-h-120">
                    <table class="w-full text-center text-sm">
                        <thead class="sticky top-0 z-10" style="background-color: #E86E00;">
                            <tr>
                                <th class="text-2xl">Stage Name</th>
                                <th class="text-2xl">Status</th>
                                <th class="text-2xl">Date</th>
                            </tr>
                        </thead>

                        <tbody class="w-full">

                            <template v-if="stage_progress && stage_progress.length > 0">
                                <tr v-for="progress in stage_progress">
                                    
                                    <td class="py-2 px-2">
                                        <div class="relative flex justify-center items-center">
                                            <img :src="dataContainer" alt="" class="object-contain w-50 lg:w-60 h-auto">
                                            <div class="w-full absolute inset-0 flex justify-center items-center text-[12px]">
                                                <span class="truncate text-sm px-2">{{ progress.stageName }}</span>
                                            </div>
                                        </div>
                                    </td>
                                    <td class="py-2 px-2">
                                        <div class="relative flex justify-center items-center">
                                            <img :src="dataContainer" alt="" class="object-contain w-50 lg:w-60 h-auto">
                                            <div class="w-full absolute inset-0 flex justify-center items-center">
                                                {{ progress.stageStatus }}
                                            </div>
                                        </div>
                                    </td>
                                    <td class="py-2 px-2">
                                        <div class="relative flex justify-center items-center">
                                            <img :src="dataContainer" alt="" class="object-contain w-50 lg:w-60 h-auto">
                                            <div class="w-full absolute inset-0 flex justify-center items-center">
                                                {{ formatDate(progress.dateCompleted) || formatDate(progress.updated_at)  }}
                                            </div>
                                        </div>
                                    </td>
                                </tr>
                            </template>
                            <tr v-else>
                                <td colspan="3" class="text-center py-4 text-gray-500 text-[34px] font-extrabold">
                                    No progress found.
                                </td>
                            </tr>

                            
                            
                        </tbody>
                    
                    </table>
                </div>
                
            </div>


           
        </div>
    </div>
    

</template>

<script setup>
    import {useForm } from '@inertiajs/vue3';
    import { computed, onMounted, ref, watch } from 'vue';
    import { usePlayButtonSound } from '../../Composables/usePlayButtonSound';
    import { route } from 'ziggy-js';
    


    const userProfileContainer = '/images/common/container/progress-container.png';
    const profileContainer = '/images/common/container/profile-container.png';
    const usernameContainer = '/images/common/container/username-container.png'
    const dataContainer = '/images/common/container/cell-container.png';

    const profileBtn = '/images/common/buttons/profileBtn.png';
    const progressBtn = '/images/common/buttons/progressBtn.png';
    const editBtn = '/images/common/buttons/editUserBtn.png';
    const changePassBtn = '/images/common/buttons/changePassBtn.png';
    const crossBtn = '/images/common/buttons/crossBtn.png';
    const doneBtn = '/images/common/buttons/doneBtn.png';
    const backBtn = '/images/common/buttons/backBtn.png'
    const checkBtn = '/images/common/buttons/checkBtn.png';

    const defaultAvatar = '/images/common/avatar/panda.png';
    const table_divider = '/images/common/table-divider.png';
    const uploadBtn = '/images/common/buttons/uploadBtn.png'


    const predefinedAvatars = [
        {
            id: 1,
            img: '/images/common/avatar/chicken.png'
        },
        {
            id: 2,
            img: '/images/common/avatar/frog.png'
        },
        {
            id: 3,
            img: '/images/common/avatar/gorilla.png'
        },
        {
            id: 4,
            img: '/images/common/avatar/horse.png'
        },
        {
            id: 5,
            img: '/images/common/avatar/owl.png'
        },
        {
            id: 6,
            img: '/images/common/avatar/panda.png'
        },
        {
            id: 7,
            img: '/images/common/avatar/parrot.png'
        },
        {
            id: 8,
            img: '/images/common/avatar/pig.png'
        },
        {
            id: 9,
            img: '/images/common/avatar/rabbit.png'
        }
    ]



    const {playButton} = usePlayButtonSound();


    const props = defineProps({
        studentInfo: [Array,Object],
        stageProgress: [Array,Object],
    });

    const form = useForm({
        username: '',
        profile_pic: '',
        avatar_path: ''
    });

    const changePass_form = useForm({
        current_password: '',
        new_password: '',
        new_password_confirmation: ''
    });



    const emit = defineEmits(['closeViewProfile']);

    const close = () => {
        playButton();
        emit('closeViewProfile');
    }

    const isUsernameEdit = ref(false);

    const editUsername = () => {
        playButton();
        isUsernameEdit.value = true;
        form.username = student_info.value.username ?? '';
    }



    const activeTab = ref('userProfile');


    const switchTab = (tab) => {
        playButton();
        activeTab.value = tab;
    }


    const isEditAvatar = ref(false);

    const toggleEditAvatar = () => {
        isEditAvatar.value = !isEditAvatar.value;
    }

    const selectedAvatar = ref(null);

    function selectAvatar(img) {
        selectedAvatar.value = img;

        form.profile_pic = null;
        form.avatar_path = img;

        form.post(route('student.updateStudentInfo'),{
            preserveScroll:true,

            onSuccess: () => {
                console.log("Avatar updated successfully");

                student_info.value.profile_pic = img;
                form.profile_pic = null;
                selectedAvatar.value = null
                isEditAvatar.value = false;
            },
            onError: () => {
                console.error("Error updating avatar");
                selectedAvatar.value = student_info.value.profile_pic
            }
        });
    }


    const displayAvatar = computed(() => {
        const pic = student_info.value.profile_pic;

        if(!pic){
            return defaultAvatar;
        }

        console.log("Pic path: ", pic);

        if (pic.startsWith('blob:') || pic.startsWith('http') || pic.startsWith('/')) {
            return pic;
        }

        return `/storage/${pic}`;
    });



    const student_info = ref({});   
    const stage_progress = ref({});
    const student_id = ref(null);
    onMounted(()=>{

        console.log("Stage progress: ", props.stageProgress);

        if(props.studentInfo || props.stageProgress){
            student_info.value = props.studentInfo;
            stage_progress.value = props.stageProgress;

            student_id.value = student_info.value.student_id;
            
        }else{
            console.log("No student info got");
        }
    });


    const onFileChange = (event) => {
        const file = event.target.files[0];

        if (!file) {
            form.profile_pic = null;
            return;
        }

        form.profile_pic = file;
        form.avatar_path = null;

        student_info.value.profile_pic = URL.createObjectURL(file);
        

        // Auto-submit the form right away
        form.post(route('student.updateStudentInfo'), {
            forceFormData: true,   // needed so file is sent properly
            preserveScroll: true,
            
            onSuccess: () => {
                console.log("Profile picture updated successfully");
                form.profile_pic = null; // clear after upload 
            },
            onError: () => {
                console.error("Error uploading profile picture")

                // revert preview if failed
                form.profile_pic = student_info.value.profile_pic;
            }
        });
    }


    const updateUsername  = () => {
        playButton();
        form.post(route('student.updateStudentInfo'), {
            onSuccess: () => {
                console.log("Success submitting update student info form");

                student_info.value.username = form.username
                isUsernameEdit.value = false;
                form.clearErrors();
            },
            onError: () => {
                console.log("Error submiting the form of updating student info");
            }
        });
    }


    const updatePassword = () => {
        playButton();
        changePass_form.put(route('admin.updateCredentials',student_id.value), {
            onSuccess: () => {
                changePass_form.reset('current_password', 'new_password', 'new_password_confirmation');
                activeTab.value = 'userProfile';
            },
            onError: (errors) => {
                console.error('change pass Validation errors:', errors); 
            },
            onFinish: () => {
                console.log('Form update request finished');
            },
            onBefore: () => {
                console.log('Submitting update credentials...');
            }
        });
    }



   function formatDate(dateString) {
        if (!dateString) return '';
        const date = new Date(dateString);
        // Use toLocaleDateString to format as MM/DD/YYYY
        return date.toLocaleDateString('en-US');
    }





   


</script>