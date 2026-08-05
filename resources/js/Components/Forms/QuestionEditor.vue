<template>

    <div 
        class="fixed inset-0 bg-[rgba(0,0,0,0.5)] z-50 flex flex-col gap-y-3 overflow-y-auto items-center pt-20 pb-5 justify-center lg:py-10" 
    >   

        <div class="w-full flex justify-between sm:max-w-md md:max-w-2xl lg:max-w-5xl">
            <div>
                <select 
                    class="border py-2 px-3 rounded-md bg-white"
                    v-model="form.type"
                    @change="changeQtype(form.type)"
                >
                    <option value="multiple_choice">Multiple Choice</option>
                    <option value="fill_blank">Fill in the blanks</option>
                </select>
            </div>

            <div class="flex gap-x-5">
                <select v-model="form.question.time_limit_seconds" class="border py-2 px-3 rounded-md bg-white">
                    <option value="10">10 Seconds</option>
                    <option value="20">20 Seconds</option>
                    <option value="30">30 Seconds</option>
                </select>

                <select v-model="form.question.points" class="border py-2 px-3 rounded-md bg-white">
                    <option value="1">1 point</option>
                    <option value="2">2 points</option>
                    <option value="5">5 points</option>
                    <option value="10">10 points</option>
                </select>
            </div>
        </div>

        <div class="w-full sm:max-w-md md:max-w-2xl lg:max-w-5xl relative p-3 flex flex-col gap-y-2" style="background-color: #1A3A25;">

            <form @submit.prevent="submit" enctype="multipart/form-data">

                <div class="flex gap-x-5 items-center">


                    <div class="w-[30%] h-64 relative overflow-hidden py-2 rounded-lg border-2 z-99" style="border-color: #129E00; background-color: #122815;" v-if="questionImage">
                        <div class="w-full h-full absolute inset-0 flex justify-center items-center">
                            <img :src="questionImage" alt="" class="object-contain w-full h-full">
                        </div>

                        <button
                            type="button"
                            @click="removeQuestionImage"
                            class="absolute top-0 right-0 text-white text-2xl font-bold hover:text-red-400 cursor-pointer z-99"
                        >
                            ✕
                        </button>


                    </div>  

                    <div class="w-full h-64 flex flex-col justify-center items-center relative" style="border-color: #129E00; background-color: #122815;">

                        <div class="w-full h-full">
                            <input
                            v-model="form.question.text"
                            type="text"
                            placeholder="Enter question here..."
                            class="
                                w-full h-full bg-transparent text-white lg:text-3xl font-bold 
                                placeholder-gray-400 border-none outline-none px-4 text-center
                            "
                            />
                        </div>

                        <div class="absolute bottom-3 right-3">
                            <!-- Upload image Button -->
                            <button
                                type="button"
                                @click="questionFileInput.click()"
                                class="text-white text-sm cursor-pointer"
                            >     
                                <img :src="imageUploadBtn" alt="" class="object-contain w-8 h-8">
                            </button>

                            <input 
                                type="file" 
                                @change="onQuestionFileChange" 
                                class="hidden" ref="questionFileInput"  
                            />
                        </div>
                    </div>

                </div>

                

                <!-- Multiple Choice Section -->
                <div v-if="form.type === 'multiple_choice'" class="pt-3">
                    <div class="flex flex-wrap gap-3 justify-center items-center overflow-hidden p-3">

                        <!-- Dynamic Choice Boxes -->
                        <div
                            v-for="(choice, index) in form.choices"
                            :key="index"
                            class="relative w-full sm:flex-1 h-40 sm:h-56 rounded-lg flex items-center justify-center transition duration-200"
                            :class="[
                                // Background color depending on index
                                index === 0 ? 'bg-blue-800' :
                                index === 1 ? 'bg-orange-400' :
                                index === 2 ? 'bg-green-600' :
                                index === 3 ? 'bg-purple-600' : 'bg-gray-500',
                                choice.is_correct ? 'ring-4 ring-green-400' : ''
                            ]"
                        >
                            <!-- Toggle Correct Button -->
                            <button
                                type="button"
                                @click="toggleCorrect(index)"
                                :class="[
                                'absolute top-2 left-2 rounded-full w-8 h-8 flex items-center justify-center font-bold transition cursor-pointer',
                                choice.is_correct
                                    ? 'bg-green-500 text-white shadow-lg scale-110'
                                    : 'bg-gray-200 text-black hover:bg-green-500 hover:text-white'
                                ]"
                            >
                                ✓
                            </button>

                            <!-- Remove Choice Button -->
                            <button
                                v-if="form.choices.length > 2"
                                type="button"
                                @click="removeChoice(index)"
                                class="absolute top-2 right-2 text-white text-2xl font-bold hover:text-red-400 cursor-pointer"
                            >
                                ✕
                            </button>

                            

                            <div class="flex flex-col gap-y-2">

                                <div v-if="imageChoice[index]" class="flex justify-center rounded-md shadow-md bg-white relative">
                                    <div>
                                        <img :src="imageChoice[index]" alt="" class="object-contain w-25 h-25">
                                    </div>

                                    <button
                                        type="button"
                                        @click="removeChoiceImage(index)"
                                        class="absolute top-0 right-2 text-2xl font-bold hover:text-red-400 cursor-pointer z-99"
                                    >
                                        ✕
                                    </button>
                                    
                                </div>

                                <!-- Choice Text Input -->
                                <input
                                    v-model="choice.text"
                                    type="text"
                                    :placeholder="!imageChoice[index] ? `Enter option ${index + 1} here` : 'Add caption here'"
                                    class="w-full text-center font-bold text-white bg-transparent border-none outline-none placeholder-gray-300 lg:text-2xl"
                                />
                            </div>

                            

                            <!-- Upload image Button -->
                            <button
                                type="button"
                                @click="choiceFileInput[index].click()"
                                class="absolute bottom-2 right-2 text-white text-2xl cursor-pointer"
                            >
                                <img :src="imageUploadBtn" alt="" class="object-contain w-8 h-8">
                            </button>
                            <input 
                                type="file" 
                                @change="(e) => onChoiceFileChange(e, index)" 
                                class="hidden"
                                :ref="el => choiceFileInput[index] = el" 
                            />
                        </div>


                        <!-- Add (+) Button -->
                        <button
                            v-if="form.choices.length < 4"
                            @click="addChoice"
                            type="button"
                            class="flex items-center justify-center w-16 h-16 bg-gray-600 rounded-lg hover:bg-gray-500 transition cursor-pointer"
                        >
                            <span class="text-white text-3xl font-bold">+</span>
                        </button>
                    </div>
                </div>


                <div v-if="form.type === 'fill_blank'" class="w-full h-40 flex justify-center items-center">
                    <div class="w-[70%]">
                        <input
                            v-model="form.answer_text"
                            type="text"
                            placeholder="Enter correct answer here..."
                            class="
                                px-4 py-2 font-bold text-white outline-none
                                rounded-lg border-b-[4px] border-b-white shadow-md
                                w-full text-center lg:text-2xl lg:h-[70px] 
                            "
                            style="background-color: #314D3A;"
                        />
                    </div>
                </div>
            </form>
        </div>

        <div class="w-full flex justify-end gap-x-5 sm:max-w-md md:max-w-2xl lg:max-w-5xl">
            <button 
                class="bg-red-500 border rounded-lg text-white font-bold px-5 py-2 cursor-pointer"
                @click="closeModal"
                type="button"
            >
                Cancel
            </button>

            <button 
                class="bg-green-500 border rounded-lg text-white font-bold px-5 py-2 cursor-pointer flex gap-x-2 items-center"
                @click="submit"
                type="button"
            >
                <img :src="saveBtn" alt="" class="object-contain w-5 h-5">
                Save
            </button>



        </div>


    </div>

</template>

<script setup>
    import { router, useForm} from '@inertiajs/vue3';
    import { route } from 'ziggy-js';
    import { defineProps, onMounted, ref,defineEmits,watch } from 'vue';
    import Swal from 'sweetalert2';


    const saveBtn = '/icons/saveBtn.png';
    const imageUploadBtn = '/icons/uploadImageBtn.png';


    const props = defineProps({
        quiz_id: Number,
        question_type: String,
        isEdit: Boolean,
        question_data: [Array, Object]
    });

    const emit = defineEmits(['successQuizStore', 'closeQuestionModal']);

    console.log("Question Data: ", props.question_data);


    const form = useForm({
        quiz_id: 0,
        type: 'multiple_choice',
        question: {
            text: '',
            points: 1,
            time_limit_seconds: 10,
            image: ''
        },
        choices: [
            {text: '', image: '', is_correct: false},
            {text: '', image: '', is_correct: false},
            {text: '', image: '', is_correct: false}
        ],
        answer_text: ''
    });


    const changeQtype = (type) => {
        form.type = type;
    }

    const closeModal = () => {
        emit('closeQuestionModal');
    }



    function toggleCorrect(index) {

        form.choices.forEach((choice, i) => {

            // If this is the clicked choice, mark it as correct
            if (i === index) {
                choice.is_correct = true
            } else {
                // Otherwise, make sure it’s not marked correct
                choice.is_correct = false;
            }

        });
    }


    function addChoice(){
        if (form.choices.length < 4) {
            form.choices.push({ text: '', is_correct: false })
        }
    }


    function removeChoice(index){
        // Don’t allow removing if only 2 choices left
        if (form.choices.length <= 2) {
            return;
        }

        // Remove the selected choice
        form.choices.splice(index, 1);

        // Check if there’s still a correct choice left
        let hasCorrect = false;
        for (const choice of form.choices) {
            if (choice.is_correct) {
                hasCorrect = true;
                break;
            }
        }

        // If none is correct, mark the first one as correct
        if (!hasCorrect && form.choices.length > 0) {
            form.choices[0].is_correct = true;
        }
    }


    const questionImage = ref(null);
    const questionFileInput = ref(null);
    const imageChoice = ref(form.choices.map(() => '')); //default value to create empty strings

    const onQuestionFileChange = (event) => {
        const file = event.target.files[0]

        if (file) {
            questionImage.value = URL.createObjectURL(file);
            form.question.image = file;
        } else {
            questionImage.value = '';
            form.question.image = null;
        }

        event.target.value = ""; 
        console.log("Add new image: ", questionImage.value, "/ ", file)
    }


    const removeQuestionImage = () => {
        questionImage.value = null;
        form.question.image = null;

        console.log("Resetting file input:", questionFileInput.value);
        // reset file input so selecting same file works again
        if (questionFileInput.value) {
            questionFileInput.value = "";
        }

        
    };


    const onChoiceFileChange = (event, index) => {
        const file = event.target.files[0];
        if (file) {
            imageChoice.value[index] = URL.createObjectURL(file);
            form.choices[index].image = file;
        } else {
            imageChoice.value[index] = '';
            form.choices[index].image = null;
        }

        event.target.value = ""; 
    };

    const choiceFileInput = ref([]);
    const removeChoiceImage = (index) => {
        imageChoice.value[index] = '';
        form.choices[index].image = null;

        // reset file input ref for that index
        if (choiceFileInput[index]) {
            choiceFileInput[index].value = "";
        }
    };


    const submit = () => {

        if(form.question.text === '' && form.question.image === ''){
            showError("Please type a question or insert a image question");
            return;
        }

        let filledCount = 0;
        let hasEmpty = false;
        let hasCorrect = false;

        if(form.type === 'multiple_choice'){
            // Check all choices one by one
            for (let i = 0; i < form.choices.length; i++) {
                const choice = form.choices[i];
                const text = choice.text.trim();
                const image = choice.image;

                if (text !== '' || image) {
                    filledCount++;
                } else {
                    hasEmpty = true;
                }

                if (choice.is_correct) {
                    hasCorrect = true;
                }
            }


            // Validations
            if (filledCount < 2) {
                showError("Please provide at least 2 filled choices.")
                return;
            }

            if (hasEmpty) {
                showError("Please fill in all choice fields.");
                return;
            }

            if (!hasCorrect) {
                showError("Please mark one correct answer.");
                return;
            }

        }else if(form.type === 'fill_blank'){
            if(form.answer_text === null || form.answer_text === '' ){
                showError("Please fill the correct answer.");
                return;
            }
        }        


        if(props.isEdit && props.question_data.id){

            form
            .transform(data => ({ ...data, _method: 'put' }))
            .post(route('quiz.question.update', props.question_data.id), {
                onSuccess: () => {
                    form.reset();
                    emit('successQuizStore');
                    // router.visit(route('quiz.edit', props.quiz_id));
                    console.log("Successfully updated question!");
                },
                onError: (errors) => {
                    showValidationErrors(errors);
                    console.error('Validation errorssss:', errors); // Inspect the errors
                },
                onFinish: () => {
                    console.log('Form request finished');
                },
                onBefore: () => {
                    console.log('Submitting...');
                }
            });
        }else{
            form.post(route('quiz.question.store'), {
                onSuccess: () => {
                    form.reset();
                    emit('successQuizStore');
                    console.log("Successfully added question!");
                },
                onError: (errors) => {
                    showValidationErrors(errors);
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
        
    }

    const showError = (message) => {
        Swal.fire({
            icon: 'error',
            title: 'Oops!',
            text: message,
            confirmButtonColor: '#ef4444',
        });
    };

    const showValidationErrors = (errors) => {
        if (!errors || Object.keys(errors).length === 0) return;

        const errorList = Object.values(errors)
            .flat()
            .map(msg => `<li style="text-align:left; margin-bottom:4px;">• ${msg}</li>`)
            .join('');

        Swal.fire({
            icon: 'error',
            title: 'Please fix the following:',
            html: `<ul style="padding:0; list-style:none;">${errorList}</ul>`,
            confirmButtonColor: '#ef4444',
        });
    };





    watch(
        () => props.question_data,
        (newData) => {
            if (newData && props.isEdit) {

                // Populate form from existing question data
                form.quiz_id = newData.quiz_id;
                form.type = newData.question_bank.type;
                form.question.text = newData.question_bank.question_text;

                if(newData.question_bank.question_image){
                    form.question.image = newData.question_bank.question_image;
                    questionImage.value = `/storage/${newData.question_bank.question_image}`
                }
                

                form.question.points = newData.points;
                form.question.time_limit_seconds = newData.time_limit_seconds;

                // if multiple choice
                if (newData.question_bank.quiz_choices && newData.question_bank.quiz_choices.length) {
                    form.choices = [];
                    imageChoice.value = [];

                    for (const [i, choice] of newData.question_bank.quiz_choices.entries()) {
                        form.choices.push({
                            text: choice.choice_text,
                            is_correct: choice.is_correct, 
                            image: choice.choice_image ?? null
                        });

                        if (choice.choice_image) {
                            imageChoice.value[i] = `/storage/${choice.choice_image}`;
                        } else {
                            imageChoice.value[i] = '';
                        }
                    }
                }


                // if fill-in-the-blanks
                if (newData.question_bank.type === 'fill_blank') {
                     form.answer_text = '';

                    if (newData.question_bank.quiz_choices && newData.question_bank.quiz_choices.length > 0) {
                        form.answer_text = newData.question_bank.quiz_choices[0].choice_text;

                    }
                }
            }
        },
        { immediate: true }
    );







    onMounted(()=>{

        console.log("Question Editor props: ",props);

        if(props.question_type){
            form.type = props.question_type;
        }

        if(props.quiz_id){
            form.quiz_id = props.quiz_id;
        }

    });








</script>