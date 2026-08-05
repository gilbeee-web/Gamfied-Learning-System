<template>
    <form @submit.prevent="saveStudentData" enctype="multipart/form-data" class="mt-5 w-full grid grid-cols-1 lg:grid-cols-2 gap-y-5 gap-x-5">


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
            class="lg:col-span-2"
            required 
        />
        
        
        
        <select 
            v-model="form.grade_level_id" id="grade_level" 
            @change="gradeLevelChange" 
            class="border rounded-lg text-md px-2 py-2 lg:px-5 lg:py-3 font-bold"
        >
            <option value="" disabled>Grade Level</option>
            <option v-for="grade_level in grade_levels" :value="grade_level.id">{{grade_level.name}}</option>
        </select>

        <select v-model="form.section_id" id="section" class="border rounded-lg text-md px-2 py-2 lg:px-5 lg:py-3 font-bold">
            <option value="" disabled>Section</option>
            <option v-for="section in sections" :key="section.id" :value="section.id">{{section.name}}</option>
        </select>
        
        
    
        <button 
            type="submit" 
            class="mt-5 px-5 py-2 lg:px-10 lg:py-3 border rounded-xl cursor-pointer text-white font-bold lg:col-span-2"
            style="background-color: #0080D7;"
        >
            Submit
        </button>

    </form>
</template>

<script setup>
    import { defineProps,defineEmits,ref, watch, onMounted } from 'vue';
    import useStudentForm from '../../Composables/useStudentForm';
    import TextInput from './TextInput.vue';
    const { form, store, onFileChange, profilePic,update } = useStudentForm();

    const cameraIcon = '/icons/camera-icon.svg';
    const isEdit = ref(false);

    const props = defineProps({
        grade_levels: Array,
        sections: Array,
        studentData: Object,
    });



    function editStudentDataMode(studentData){
        if(!studentData){
            isEdit.value = false;
            form.reset();
            profilePic.value = '/images/common/default-profile.jpg';
            return;
        }

        isEdit.value = true;

        form.username       = studentData.username       ?? '';
        form.profile_pic    = studentData.profile_pic    ?? '';
        form.student_id     = studentData.student_id     ?? '';
        form.lrn            = studentData.lrn            ?? '';
        form.firstName      = studentData.firstName      ?? '';
        form.middleName     = studentData.middleName     ?? '';
        form.lastName       = studentData.lastName       ?? '';
        form.grade_level_id = studentData.grade_level_id ?? '';
        form.section_id     = studentData.section_id     ?? '';
        form.qr_code        = studentData.qr_code        ?? '';

        if(studentData.profilePic){
            console.log("Profile Pic: ", studentData.profilePic);

            if (studentData.profilePic.startsWith('/')) {
                profilePic.value = studentData.profilePic;
            }else{
                profilePic.value = `/storage/${studentData.profilePic}`
            }
        }else{
            profilePic.value = '/images/common/default-profile.jpg';
        }
    }


    watch(
        () => props.studentData,
        (studentData) => {
            editStudentDataMode(studentData);
        },
        { immediate: true }
    );



    const emit = defineEmits(['grade-level-change', 'successSubmit']);


    const gradeLevelChange = () => {
        emit('grade-level-change', form.grade_level_id);
    }


    const saveStudentData = () => {
        if(!isEdit.value){
            store(()=>{
                emit('successSubmit');
            });
        }else{
            if(props.studentData && props.studentData.student_id){
                update(props.studentData.student_id,()=>{
                    emit('successSubmit');
                });
            }
        }
    }

   






</script>