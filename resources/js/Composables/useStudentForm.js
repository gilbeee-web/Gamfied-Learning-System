import { router, useForm } from "@inertiajs/vue3";
import { ref } from "vue";
import { route } from "ziggy-js";
import Swal from "sweetalert2";

export default function useStudentForm(){

    //not adding password or password confirmation because it is predefined by lrn to use QR code
    const form = useForm({
        username: '',
        profile_pic: '',
        student_id: '',
        lrn: '',
        firstName: '',
        middleName: '',
        lastName: '',
        grade_level_id: '',
        section_id: '',
        qr_code: ''
    });


    const credentialsForm = useForm({
        username: '',
        current_password: '',
        new_password: '',
        new_password_confirmation: ''
    });


    const store = (onSuccessMethod) => {
        form.post(route('admin.storeStudent'), {
            onSuccess: () => {
                form.reset('profile_pic')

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
        })
    }

    const update = (id, onSuccessMethod) => {
        form
        .transform(data => ({ ...data, _method: 'put' }))
        .post(route('admin.updateStudent',id), {
            onSuccess: () => {
                form.reset('password', 'password_confirmation', 'profile_pic');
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

    const updateCredentials = (id) => {
        credentialsForm.put(route('admin.updateCredentials',id), {
            onSuccess: () => {
            credentialsForm.reset('password', 'password_confirmation', 'username');
            },
            onError: (errors) => {
                console.error('Validation errors:', errors); 
            },
            onFinish: () => {
                console.log('Form update request finished');
            },
            onBefore: () => {
                console.log('Submitting update credentials...');
            }
        });
    };



    const getStudentData = async (id) => {
        try {
            const response = await axios.get(`get-student-details/${id}`);

            console.log("student data: ", response.data);

            return response.data;

        } catch (error) {
            console.log("Error getting student data: " , error);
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


    const destroyStudent = async (id) => {

        const result = await Swal.fire({
            title: 'Are you sure?',
            text: "This will permanently delete the student and its activity.",
            icon: 'warning',
            showCancelButton: true,
            confirmButtonColor: '#d33',
            confirmButtonText: 'Delete',
            cancelButtonText: 'Cancel'
        });

        if (!result.isConfirmed){
            return;
        }

        router.delete(route('admin.destroyStudent', id), {
            preserveScroll: true,
            onSuccess: () => {
                console.log("Student deleted successfully!")
            },
            onError: (errors) => {
                console.error("Error deleting Student", errors)
            }
        });
    }


    return {
        form,
        store,
        update,
        destroyStudent,
        onFileChange,
        profilePic,
        getStudentData,
        updateCredentials,
        credentialsForm
    }




}