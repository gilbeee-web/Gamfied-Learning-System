import { useForm } from "@inertiajs/vue3";
import axios from "axios";
import { route } from "ziggy-js";




export default function useStageForm(){

    const form = useForm({
        lesson_id: null,
        status: null,
        stars_earned: null
    });

    const saveLessonProgress = (lesson_id, stars_earned, status) => {
        form.lesson_id = lesson_id
        form.stars_earned = stars_earned
        form.status = status

        return new Promise((resolve, reject) => {
        form.post(route('stage.saveLessonProgress'), {
            preserveScroll: true,
            onBefore: () => {
            console.log('Submitting...')
            },
            onSuccess: (page) => {
            form.reset()
            console.log('Successfully saved lesson progress!')
            resolve(page)
            },
            onError: (errors) => {
            console.error('Validation errors:', errors)
            reject({ type: 'validation', errors })
            },
            onFinish: () => {
            console.log('Form request finished')
            },
        })
    })
  }


  const instruction_progressForm = useForm({
    lesson_id: null,
    scene_index: null,
    block_index: null,
    line_index: null
  });


    const saveInstructionProgress = (lesson_id, scene_index,block_index, line_index) => {

        console.log("Trigger the saving process");

        instruction_progressForm.lesson_id = lesson_id;
        instruction_progressForm.scene_index = scene_index;
        instruction_progressForm.block_index = block_index;
        instruction_progressForm.line_index = line_index;

        return new Promise((resolve, reject) => {
            instruction_progressForm.post(route('stage.saveInstructionProgress'), {
                preserveScroll: true,
                onBefore: () => {
                    console.log('Submitting...')
                },
                onSuccess: (page) => {
                    form.reset()
                    console.log('Successfully saved instruction progress!')
                    resolve(page)
                },
                onError: (errors) => {
                    console.error('Validation errors:', errors)
                    reject({ type: 'validation', errors })
                },
                onFinish: () => {
                    console.log('Form request finished')
                },
            })
        })
    }


    const getInstructionProgress = async (lesson_id) => {
        try {
            const response = await axios.get(route('stage.getInstructionProgress', {lesson_id}, true));
            console.log("Instruction progress Data: ", response.data);
            
            return response.data;
        } catch (error) {
            console.log("Error getting instruction Progress: ", error);
        }
    }





    const getAssessmentData = async (lesson_id) => {
        try {
            const response = await axios.get(route('stage.getAssessmentData', {lesson_id}, true));
            console.log("Assessment Data: ", response.data);
            

            return response.data;

        } catch (error) {
            console.log("Error getting Assessment data: " , error);
        }
    }


    const getStudentInfo = async () => {
        try {
            const response = await axios.get(route('student.getStudentInfo'));
            console.log("Student Info: ", response.data);
            
            return response.data;

        } catch (error) {
            console.log("Error getting Student Info: " , error);
        }
    }


    return {
        form,
        getAssessmentData,
        saveLessonProgress,
        saveInstructionProgress,
        getStudentInfo,
        getInstructionProgress
    }
}