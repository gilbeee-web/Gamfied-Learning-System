<template>
    <div 
        class="fixed inset-0 bg-[rgba(0,0,0,0.5)] z-50 flex flex-col gap-y-3 overflow-hidden items-center pt-20 pb-5 justify-center lg:py-10" 
    >   

        <div class="w-[35%] bg-white rounded-lg">

            <div class="w-full rounded shadow-md flex justify-between items-center p-3">
                <span class="text-xl font-bold">Assign Quiz</span>
                
                <button 
                    class="text-2xl cursor-pointer"
                    @click="() => emit('closeAssignForm')"
                >
                    &times;
                </button>
            </div>


            <div class="w-full flex flex-col gap-y-5 py-5 px-10">

                <div class="flex gap-x-3 justify-between items-center">

                    <div class="w-full flex flex-col gap-y-1">
                        <span class="font-semibold text-md">Session Attempts</span>

                        <div class="relative">
                            <select 
                                v-model="form.max_attempt"
                                class="w-full border border-gray-400 py-2 px-3 pr-10 text-lg font-bold rounded-md appearance-none"
                            >
                                <option value="0">Unlimited</option>
                                <option value="1">1</option>
                                <option value="2">2</option>
                                <option value="3">3</option>
                            </select>
                        
                            <img 
                                :src="dropdownBtn" 
                                alt="" 
                                class="w-5 h-5 absolute right-3 top-1/2 -translate-y-1/2 invert"
                            >
                        </div>

                        <span v-if="form.errors.max_attempt" class="text-red-600 text-sm">
                            {{ form.errors.max_attempt }}
                        </span>
                    </div>

                    <div class="w-full flex flex-col gap-y-1">
                        <span class="font-semibold text-md">Assign Section</span>

                        <div class="relative">
                            <select 
                                v-model="form.section_id"
                                class="w-full border border-gray-400 py-2 px-3 pr-10 text-lg font-bold rounded-md appearance-none"
                            >
                                <option disabled value="">Select a Section</option>
                                <option
                                    v-for="section in assign_sections"
                                    :key="section.id"
                                    :value="section.id"
                                >
                                    {{ section.name }}
                                </option>
                            </select>
                        
                            <img 
                                :src="dropdownBtn" 
                                alt="" 
                                class="w-5 h-5 absolute right-3 top-1/2 -translate-y-1/2 invert"
                            >
                        </div>

                        <span v-if="form.errors.section_id" class="text-red-600 text-sm">
                            {{ form.errors.section_id }}
                        </span>
                    </div>

                </div>
                



                <div class="flex justify-between items-center">

                    <span class="font-semibold">Shuffle Questions</span>

                    <label class="relative inline-flex items-center cursor-pointer">
                        <input type="checkbox" v-model="form.shuffle_question" class="sr-only peer" />
                        <div
                            class="w-11 h-6 bg-gray-400 peer-focus:outline-none
                                rounded-full peer peer-checked:bg-green-500 transition-colors duration-300"
                        ></div>
                        <div
                            class="absolute left-1 top-1 border-2 border-white w-4 h-4 rounded-full transition-transform duration-300
                                peer-checked:translate-x-5"
                        ></div>
                    </label>
                </div>


                <div class="flex justify-between items-center">

                    <span class="font-semibold">Shuffle Choices</span>

                    <label class="relative inline-flex items-center cursor-pointer">
                        <input type="checkbox" v-model="form.shuffle_choices" class="sr-only peer" />
                        <div
                            class="w-11 h-6 bg-gray-400 peer-focus:outline-none 
                                rounded-full peer peer-checked:bg-green-500 transition-colors duration-300"
                        ></div>
                        <div
                            class="absolute left-1 top-1 border-2 border-white w-4 h-4 rounded-full transition-transform duration-300
                                peer-checked:translate-x-5"
                        ></div>
                    </label>
                </div>

            </div>


            <div class="w-full border-y border-green-500 px-10 py-5 bg-gray-300">

                <div class="flex flex-col gap-y-2 border-b pb-5">
                    <div class="flex justify-between">
                        <span>Start Time</span>

                        <label class="flex items-center cursor-pointer space-x-3">
                            <!-- Label text on the left -->
                            <span class="text-gray-700 text-sm font-medium">Start Now</span>

                            <!-- Toggle switch -->
                            <div class="relative">
                                <input type="checkbox" v-model="isStartNow" class="sr-only peer" />
                                <div
                                    class="w-11 h-6 bg-gray-400 rounded-full peer-checked:bg-green-500 transition-colors duration-300"
                                ></div>
                                <div
                                    class="absolute top-1 left-1 w-4 h-4 border-2 border-white rounded-full transition-transform duration-300 peer-checked:translate-x-5"
                                ></div>
                            </div>
                        </label>
                    </div>

                    <span class="text-sm">Set a custom start date and time</span>

                    <div class="w-full flex flex-col gap-y-2 justify-center items-center">
                        <div class="w-full flex gap-x-2">
                            <input 
                                v-model="form.start_date"
                                type="date" 
                                :disabled="isStartNow"
                                :class="[
                                    'w-full border border-gray-500 p-2 bg-white rounded-lg transition-opacity duration-200',
                                    isStartNow ? 'opacity-50 cursor-not-allowed' : 'opacity-100'
                                ]"
                            >
                                                                         
                            <input 
                                v-model="form.start_time"
                                type="time" 
                                :disabled="isStartNow"
                                :class="[
                                    'w-full border border-gray-500 p-2 bg-white rounded-lg transition-opacity duration-200',
                                    isStartNow ? 'opacity-50 cursor-not-allowed' : 'opacity-100'
                                ]"
                            >


                            <!-- <span v-if="form.errors.start_time" class="text-red-600 text-sm">
                                {{ form.errors.start_time }}
                            </span> -->
                            
                            
                        </div>

                        <span v-if="form.errors.start_date" class="text-red-600 text-sm">
                            {{ form.errors.start_date }}
                        </span>
                    </div>

                    

                </div>

                
                <div class="flex flex-col gap-y-2 py-3">
                    <div class="flex justify-between">
                        <span>End Time</span>

                        <label class="flex items-center cursor-pointer space-x-3">
                            <!-- Label text on the left -->
                            <span class="text-gray-700 text-sm font-medium">No Deadline</span>

                            <!-- Toggle switch -->
                            <div class="relative">
                                <input type="checkbox" v-model="isNoDeadLine" class="sr-only peer" />
                                <div
                                    class="w-11 h-6 bg-gray-400 rounded-full peer-checked:bg-green-500 transition-colors duration-300"
                                ></div>
                                <div
                                    class="absolute top-1 left-1 w-4 h-4 border-2 border-white rounded-full transition-transform duration-300 peer-checked:translate-x-5"
                                ></div>
                            </div>
                        </label>
                    </div>

                    <span class="text-sm">Set a custom start date and time</span>

                    <div class="w-full flex flex-col gap-y-2 justify-center items-center">

                        <div class="w-full flex gap-x-2">
                        
                            <input 
                                v-model="form.end_date"
                                type="date" 
                                :disabled="isNoDeadLine"
                                :class="[
                                    'w-full border border-gray-500 p-2 bg-white rounded-lg transition-opacity duration-200',
                                    isNoDeadLine ? 'opacity-50 cursor-not-allowed' : 'opacity-100'
                                ]"
                            >

                            <input 
                                v-model="form.end_time"
                                type="time" 
                                :disabled="isNoDeadLine"
                                :class="[
                                    'w-full border border-gray-500 p-2 bg-white rounded-lg transition-opacity duration-200',
                                    isNoDeadLine ? 'opacity-50 cursor-not-allowed' : 'opacity-100'
                                ]"
                            >

                            <!-- <span v-if="form.errors.end_time" class="text-red-600 text-sm">
                                {{ form.errors.end_time }}
                            </span> -->                        
                        </div>

                        <span v-if="form.errors.end_date" class="text-red-600 text-sm">
                            {{ form.errors.end_date }}
                        </span>

                    </div>
                    
                </div>




            </div>


            <div class="w-full rounded flex items-center p-3 py-3 mt-3 shadow-[0_-4px_6px_-1px_rgba(0,0,0,0.1)]">

                <div class="w-full flex justify-end gap-x-5">
                    <button 
                        class="bg-gray-200 rounded-lg text-gray-500 font-extrabold px-5 py-2 cursor-pointer flex gap-x-2 items-center"
                        type="button"
                        @click="()=> emit('closeAssignForm')"
                    >
                        
                        Cancel
                    </button>

                    <button 
                        class="bg-green-500 border rounded-lg text-white font-bold px-5 py-2 cursor-pointer flex gap-x-2 items-center"
                        type="button"
                        @click="submit"
                    >
                        
                        Save
                    </button>
                </div>
                
            </div>


        </div>



    </div>
</template>

<script setup>
    import { useForm } from '@inertiajs/vue3';
    import { ref,defineProps, watch, onMounted,defineEmits } from 'vue';



    const props = defineProps({
        quiz_id: Number,
        quiz_sessionEdit: Object,
        sections: Array
    });

    const emit = defineEmits(['closeAssignForm', 'refreshSessionList']);


    const form = useForm({
        max_attempt: 1,
        section_id: '',
        shuffle_question: true,
        shuffle_choices: true,
        start_date: null,
        start_time: null,
        end_date: null,
        end_time: null
    });

    
    const dropdownBtn = '/icons/drop-down.png';

    const isEditSession = ref(false);
    const isStartNow = ref(true);
    const isNoDeadLine = ref(false);


    const submit = () => {


        if (form.processing) return;

        //convert true or false to 1 or 0
        form.shuffle_question = form.shuffle_question ? 1 : 0;
        form.shuffle_choices = form.shuffle_choices ? 1 : 0;

        if(isEditSession.value && session_id.value){
            
            form.put(route('quiz_session.update', session_id.value), {
                onSuccess: () => {
                    console.log("Successfully updated a quiz session!");
                    emit('closeAssignForm');
                    emit('refreshQuizSessionList');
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
        }else{
            if(props.quiz_id){

                form.post(route('quiz_session.store', props.quiz_id), {
                    onSuccess: () => {
                        form.reset();
                        emit('closeAssignForm');
                        emit('refreshQuizSessionList');
                        console.log("Successfully created a quiz session!");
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
        }
    }


    //reset the value if start now
    watch(isStartNow, (newVal) => {
        if (newVal) {
            form.start_date = null;
            form.start_time = null;
        }
    });

    //reset the value if no deadline
    watch(isNoDeadLine, (newVal) => {
        if (newVal) {
            form.end_date = null;
            form.end_time = null;
        }
    });

    const session_id = ref(null);
    const assign_sections = ref(null);
    onMounted(()=>{
        if(props.quiz_sessionEdit){
            const session = props.quiz_sessionEdit;
            isEditSession.value = true;
            isStartNow.value = false;

            session_id.value = session.id;
            form.max_attempt = session.max_attempt;
            form.shuffle_question = session.shuffle_question === 1;
            form.shuffle_choices = session.shuffle_choices === 1;
            form.section_id = session.section_id ?? '';



            if (session.start_time) {
                const [startDate, startTime] = session.start_time.split(' ');
                form.start_date = startDate;
                form.start_time = startTime ? startTime.slice(0, 5) : null; // HH:mm
            } else {
                form.start_date = null;
                form.start_time = null;
            }

            if (session.end_time) {
                const [endDate, endTime] = session.end_time.split(' ');
                form.end_date = endDate;
                form.end_time = endTime ? endTime.slice(0, 5) : null;
            } else {
                form.end_date = null;
                form.end_time = null;
            }

            console.log("Edit Value: ", props.quiz_sessionEdit);
        }

        if(props.sections){
            console.log("Sections: ", props.sections);
            assign_sections.value = props.sections;
        }
    });






</script>