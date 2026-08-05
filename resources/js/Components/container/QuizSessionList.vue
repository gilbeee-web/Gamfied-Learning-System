<template>

    <div class="w-full flex justify-between items-center flex-wrap gap-y-3">

        <div class="flex items-center gap-x-3 flex-shrink-0">
            <button 
                class="py-1 cursor-pointer"
                @click="()=> emit('closeSessionList')"
            >
                <img :src="backBtn" alt="" class="object-contain w-8 h-8 invert" />
            </button>
            <span class="text-2xl font-bold whitespace-nowrap">Quiz Sessions</span>
        </div>

        <div class="w-full sm:w-[40%]">
            <input 
                type="text"
                class="border border-black rounded-md bg-white w-full py-3 text-center font-extrabold text-gray-500"
                v-model="searchInput"
                @input="refreshQuizSessions"
                placeholder="Search..."
            />
        </div>
    </div>


    <div class="w-full flex justify-between items-center mt-10">
        
        <div class="flex gap-x-8 items-center bg-white rounded-xl px-3 py-2 shadow-md">
            <button
                class="font-bold px-5 py-2 rounded-md cursor-pointer"
                :style="{ background: activeTab === 'all' ? '#D9D9D9' : '#FFFFFF' }"
                @click="switchTab('all')"
            >
            All
            </button>


            <button
                class="font-bold px-5 py-2 rounded-md cursor-pointer"
                :style="{ background: activeTab === 'active' ? '#D9D9D9' : '#FFFFFF' }"
                @click="switchTab('active')"
            >
            Running
            </button>

            <button
                class="font-bold px-5 py-2 rounded-md cursor-pointer"
                :style="{ background: activeTab === 'scheduled' ? '#D9D9D9' : '#FFFFFF' }"
                @click="switchTab('scheduled')"
            >
            Scheduled
            </button>


            <button
                class="font-bold px-5 py-2 rounded-md cursor-pointer"
                :style="{ background: activeTab === 'ended' ? '#D9D9D9' : '#FFFFFF' }"
                @click="switchTab('ended')"
            >
            Completed
            </button>

        </div>

        <div>
            <div class="flex items-center bg-white border border-gray-300 rounded-lg overflow-hidden shadow-md">
                <span class="px-4 border-r text-gray-600 font-medium text-sm">Filter by start time:</span>
                <input 
                    type="date" 
                    v-model="startTime"
                    class="p-3 outline-none flex-1 text-gray-700"
                    @change="refreshQuizSessions"
                >
            </div>
        </div>

    </div>


    <div class="w-full mt-5">
        <div class="overflow-hidden border border-gray-300 rounded-xl shadow-xl">
            <table class="w-full text-sm text-center border-collapse">
                <thead style="background-color: #009B50;" class="text-white font-bold text-md lg:text-xl">
                    <tr>
                        <th class="px-4 py-2 hidden sm:table-cell">Quiz Title</th>
                        <th class="px-4 py-2">Join Code</th>
                        <th class="px-4 py-2">Status</th>
                        <th class="px-4 py-2">Start Time</th>
                        <th class="px-4 py-2">End Time</th>
                        <th class="px-4 py-2">Action</th>
                    </tr>
                </thead>
                <tbody class="bg-white">

                    <tr v-if="sessions && sessions.length === 0">
                        <td class="px-4 py-4 text-gray-500 text-lg" colspan="6">
                            No Quiz session found
                        </td>
                    </tr>

                    <tr v-for="(session,index) in sessions">

                        <td class="px-4 py-2 text-sm lg:text-lg text-gray-800 hidden sm:table-cell">{{ session.quiz.title }}</td>
                        <td class="px-4 py-2 text-sm lg:text-lg text-gray-800">{{ session.join_code }}</td>

                        <td class="py-2 text-sm lg:text-lg text-gray-800">
                            {{
                                session.is_empty
                                    ? 'No Participants'
                                    : session.status === 'ended'
                                    ? 'Completed'
                                    : session.status === 'active'
                                    ? 'Ongoing'
                                    : session.status === 'scheduled'
                                    ? 'Scheduled'
                                    : session.status
                            }}
                        </td>


                        <td class="py-2 text-sm lg:text-lg text-gray-800">{{ formatDateTime(session.start_time) }}</td>
                        <td class="py-2 text-sm lg:text-lg text-gray-800">{{ formatDateTime(session.end_time) }}</td>

                        <td class="py-2 text-sm lg:text-lg text-gray-800">
                            <button
                                class="border px-3 rounded-lg text-white cursor-pointer"
                                :class="{
                                'bg-green-500': session.status === 'active',
                                'bg-blue-500': session.status === 'scheduled',
                                'bg-gray-500': session.status === 'ended',
                                }"
                                @click="handleAction(session.id,session.quiz_id,session.status)"
                            >
                                {{
                                session.status === 'ended'
                                    ? 'Result'
                                    : session.status === 'active'
                                    ? 'View'
                                    : session.status === 'scheduled'
                                    ? 'Edit'
                                    : 'View'
                                }}
                            </button>
                        </td>
                    </tr>
                </tbody>
            </table>
        </div>
    </div>


    <div v-if="isEdit">
        <AssignForm 
            :quiz_session-edit="selectedSession" 
            :sections="session_assignSections"
            @close-assign-form="() => isEdit = false"
            @refreshQuizSessionList="refreshQuizSessions"
        />
    </div>









</template>

<script setup>
    import { ref, defineProps, onMounted, defineEmits } from 'vue';
    import AssignForm from '../Forms/AssignForm.vue';
    import { router } from '@inertiajs/vue3';
    import { route } from 'ziggy-js';
    import axios from 'axios';


    const props = defineProps({
        quiz_sessions: Array
    });

    const emit = defineEmits(['closeSessionList']);

    const backBtn = '/icons/backBtn.png';

    const activeTab = ref('all')


    

    

    const isEdit = ref(false);
    const selectedSession = ref(null);
    const session_assignSections = ref(null);
    const handleAction = async (session_id,quiz_id,status) => {
        
        if(status === 'ended' || status === 'active'){
            router.visit(route('quiz_session.view', session_id));
            return;
        }else{
            try {
                const sessionResponse = await axios.get(route('quiz_session.edit',session_id));

                if (sessionResponse.data) {
                    selectedSession.value = sessionResponse.data;

                    console.log("Selected session: ", selectedSession.value);

                    //get the grade level id of the quiz in quiz_id of quiz_session data
                    const gradeLevelId = selectedSession.value.quiz.grade_level_id;

                    if(gradeLevelId){
                        const sectionResponse = await axios.get(route('admin.getSection', gradeLevelId));
                        
                        if (sectionResponse.data) {
                            session_assignSections.value = sectionResponse.data;
                        } else {
                            alert("Failed to get sections for this grade level.");
                        }
                    }else{
                        console.warn("No grade_level_id found in session data.");
                    }


                } else {
                    alert("Failed to get session data to edit.");
                }
            } catch (error) {
                console.error('Error getting reusable quizzes: ', error);
            }finally {
                isEdit.value = true;
            }
            
        }
    }

    const searchInput = ref('');
    const startTime = ref(null);
    const refreshQuizSessions = async () => {
        
        try {
            const response = await axios.get(route('quiz_session.getQuizSession'), {
                params: { 
                   status: activeTab.value,
                   searchInput: searchInput.value ?? '',
                   start_time: startTime.value ?? null
                }
            });

            sessions.value = response.data;

            console.log("quizSessions: ", sessions.value);

        } catch (error) {
            console.error('fetch error:', error)
        }
    }


    const switchTab = async (tab) => {

        activeTab.value = tab;

        refreshQuizSessions();
    }


    const formatDateTime = (dateTime) => {
        if (!dateTime) return '—';

        const date = new Date(dateTime);
        return date.toLocaleDateString('en-US', {
            month: 'short', // short = "Jan", "Feb", "Mar", ...
            day: 'numeric',
            year: 'numeric'
        });
    };

    const sessions = ref(null);
    onMounted(()=>{
        if(props.quiz_sessions){
            sessions.value = props.quiz_sessions;
        }
    });
    


</script>