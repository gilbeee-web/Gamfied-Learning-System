<template>
    <form @submit.prevent="updateCredentials(studentData.student_id)" class="mt-5 w-full grid grid-cols-1 lg:grid-cols-2 gap-y-5 gap-x-5">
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
</template>

<script setup>
    import TextInput from './TextInput.vue';
    import useStudentForm from '../../Composables/useStudentForm';
    import { defineProps,defineEmits,watch } from 'vue';

    const { credentialsForm, updateCredentials } = useStudentForm();


    const props = defineProps({
        studentId: Number,
        studentData: Object
    }); 

    watch(
        () => props.studentData,
        (studentData) => {
            console.log("Student credentials: ", studentData);
            credentialsForm.username = studentData.username;

        },
        { immediate: true }
    );


</script>