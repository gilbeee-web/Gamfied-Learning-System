import { router, useForm } from "@inertiajs/vue3";
import axios from "axios";
import { ref } from "vue";
import { route } from "ziggy-js";
import Swal from "sweetalert2";

export default function useTeacherForm(){

    const form = useForm({
        username: '',
        password: '',
        profile_pic: '',
        teacher_id: '',
        firstName: '',
        middleName: '',
        lastName: '',
        grade_level_id: '',
        section_id: '',
        password_confirmation: '',
    });

    const credentialsForm = useForm({
        username: '',
        current_password: '',
        new_password: '',
        new_password_confirmation: '',
    })


    

    const store = (onSuccessMethod) => {
        form.post(route('admin.storeTeacher'), {
            onSuccess: () => {
                form.reset();

                if(onSuccessMethod) {
                    onSuccessMethod();
                }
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
    };


    const update = (id, onSuccessMethod) => {
        form
        .transform(data => ({ ...data, _method: 'put' }))
        .post(route('admin.updateTeacher',id), {
            onSuccess: () => {
                form.reset();
                if(onSuccessMethod) {
                    onSuccessMethod();
                }

            },
            onError: (errors) => {
                console.error('Validation errors:', errors); // Inspect the errors
            },
            onFinish: () => {
                console.log('Form update request finished');
            },
            onBefore: () => {
                console.log('Submitting update...');
            }
        });
    };


    const updateCredentials = (id, onSuccessMethod) => {
        credentialsForm.put(route('admin.updateCredentials',id), {
            onSuccess: () => {
                credentialsForm.reset('password', 'password_confirmation', 'username');
                if(onSuccessMethod) {
                    onSuccessMethod();
                }
            },
            onError: (errors) => {
                console.error('Validation errors:', errors); // Inspect the errors
            },
            onFinish: () => {
                console.log('Form update request finished');
            },
            onBefore: () => {
                console.log('Submitting update...');
            }
        });
    };



    const teacher_data = ref([]);

    const getTeacherData = async (id) => {
        try {
            const response = await axios.get(`get-teacher-details/${id}`);

            teacher_data.value = response.data;

            return response.data;

            console.log(teacher_data.value);

        } catch (error) {
            console.log("Error getting teacher data: " , error);
        }
    }


    const defaultPic = '/images/common/default-profile.jpg'
    const profilePic = ref(defaultPic);

    const onFileChange = (event) => {
        const file = event.target.files[0]
        if (file) {
            profilePic.value = URL.createObjectURL(file)
            form.profile_pic = file;
        } else {
            profilePic.value = defaultPic
            form.profile_pic = null;
        }
    }


    const destroyTeacher = async (id) => {

        const result = await Swal.fire({
            title: 'Are you sure?',
            text: "This will permanently delete the Teacher.",
            icon: 'warning',
            showCancelButton: true,
            confirmButtonColor: '#d33',
            confirmButtonText: 'Delete',
            cancelButtonText: 'Cancel'
        });

        if (!result.isConfirmed){
            return;
        }
        
        router.delete(route('admin.destroyTeacher', id), {
            preserveScroll: true,
            onSuccess: () => {
                console.log("Teacher deleted successfully!")
            },
            onError: (errors) => {
                console.error("Error deleting teacher", errors)
            }
        });
        
    }


    return {
        form,
        store,
        onFileChange,
        getTeacherData,
        profilePic,
        update,
        credentialsForm,
        updateCredentials,
        destroyTeacher
    }
}