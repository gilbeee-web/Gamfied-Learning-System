<template>
    <TeacherLayout :username="props.username" :profile_pic="props.profile_pic" :tab-name="tabName">




        <div class="w-full h-full p-4">

            <!-- <span class="w-full flex justify-center text-[28px] font-bold" style="color: #009B5A;">
                {{ props.grade_level }} - {{ props.section }}
            </span> -->
            <div class="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                
                <section 
                    class="rounded-xl flex flex-col shadow-md p-5"
                    :style="{ backgroundColor: '#009B50' }"
                >   
                    <div class="w-full flex items-center gap-x-20">
                        <img :src="icons[1]" alt="Applicants Icon" class="object-contain w-20 h-20">
                        <span class="text-[50px] font-bold text-white">{{ props.total_students ?? 0 }}</span>
                    </div>
                    <span class="w-full flex justify-center mt-1 text-[25px] font-bold text-white">Total Students</span>
                </section>

                <section 
                    class="rounded-xl flex flex-col shadow-md p-5"
                    :style="{ backgroundColor: '#009B50' }"
                >   
                    <div class="w-full flex items-center gap-x-20">
                        <img :src="icons[2]" alt="Applicants Icon" class="object-contain w-20 h-auto">
                        <span class="text-[50px] font-bold text-white">{{ props.quiz_created ?? 0 }}</span>
                    </div>
                    <span class="w-full flex justify-center mt-1 text-[25px] font-bold text-white">Quiz Created</span>
                </section>

                <section 
                    class="rounded-xl flex flex-col shadow-md p-5"
                    :style="{ backgroundColor: '#009B50' }"
                >   
                    <div class="w-full flex items-center gap-x-20">
                        <img :src="icons[4]" alt="Applicants Icon" class="object-contain w-20 h-auto">
                        <span class="text-[50px] font-bold text-white">{{ props.active_quiz ?? 0 }}</span>
                    </div>
                    <span class="w-full flex justify-center mt-1 text-[25px] font-bold text-white">Active Quiz</span>
                </section>
    
            </div>



            <div class="pt-10">
                <div class="flex justify-between items-center">
                    <span class="font-bold text-[24px]" style="color: #009B5A;">Student Recent Activities</span>

                    <div class="flex items-center bg-white border border-gray-300 rounded-lg overflow-hidden shadow-md">
                        <span class="px-4 border-r text-gray-600 font-medium text-sm">Filter by date:</span>
                        <input 
                            type="date" 
                            v-model="filterDate"
                            class="p-3 outline-none flex-1 text-gray-700"
                        >
                    </div>
                </div>

                <div class="w-full h-full mt-3">
                    <div class="overflow-hidden border border-gray-300 rounded-xl shadow-xl">
                        <table class="w-full text-sm text-center border-collapse">
                            <thead style="background-color: #009B50;" class="text-white font-bold text-md lg:text-xl">
                                <tr>
                                    <th class="px-4 py-2 hidden sm:table-cell">Full Name</th>
                                    <th class="px-4 py-2">Action</th>
                                    <th class="px-4 py-2">Details</th>
                                    <th class="px-4 py-2">Date</th>
                                </tr>
                            </thead>
                            <tbody class="bg-white">

                                <template v-if="readableAudit && readableAudit.length">
                                    <tr v-for="record in readableAudit" :key="record.date">
                                        <td class="px-4 py-2 text-sm lg:text-lg text-gray-800 hidden sm:table-cell">{{ record.fullName }}</td>
                                        <td class="py-2 text-sm lg:text-lg text-gray-800">{{ record.action }}</td>
                                        <td class="py-2 text-sm lg:text-lg text-gray-800">
                                            <h1>{{ record.completedAction || '__' }}</h1>
                                            <p class="text-xs">Star Earned: {{ record.earned_star }}</p>
                                        </td>
                                        <td class="py-2 text-sm lg:text-lg text-gray-800">{{ record.date }}</td>
                                    </tr>
                                </template>
                                

                                <tr v-else>
                                    <td colspan="5" class="text-center py-4 text-gray-500 text-[34px] font-extrabold">
                                        No record found.
                                    </td>
                                </tr>
                            </tbody>
                        </table>
                    </div>
                </div>


            </div>





        </div>
    </TeacherLayout>
 
</template>

<script setup>
    import { route } from "ziggy-js";
    import { router } from "@inertiajs/vue3";
    import TeacherLayout from "../../Layouts/TeacherLayout.vue";
    import { computed, onMounted, watch,ref } from "vue";

    const tabName = "Dashboard"

    const props = defineProps({
        username: String,
        profile_pic: String,
        total_students: Number,
        quiz_created: Number,
        active_quiz: Number,
        audits: Object
    });

    const icons = [
        '/icons/teachers-icon.png',
        '/icons/student-icon.png',
        '/icons/quiz-icon.svg',
        '/icons/dashboard-icon.png',
        '/icons/activeQuiz-icon.svg'
    ];



    const readableAudit = computed(() => {
        if(!props.audits || props.audits.length === 0){
            return [];
        }

        return props.audits.map(audit => {
            const user = audit.user;
            let fullName = 'Unknown';
            let role = 'N/A';
            let actionDescription = 'Unknown Action';
            let completedAction = '';
            let earned_star = 0;

            if(user){
                role = user.role;

                if(role === 'Student' && user.student_profile){
                    fullName = `${user.student_profile.firstName} ${user.student_profile.lastName}`;
                }else if (role === 'Teacher' && user.teacher_profile) {
                    fullName = `${user.teacher_profile.firstName} ${user.teacher_profile.lastName}`;
                } else {
                    fullName = user.username;
                }
            }

            const modelName = audit.auditable_type.split('\\').pop();

            switch(audit.event){
                case 'updated':
                    const customProps = typeof audit.custom_properties === 'string'
                        ? JSON.parse(audit.custom_properties)
                        : audit.custom_properties;

                    if (modelName === 'LessonProgress' && audit.new_values.status === 'completed') {
                        actionDescription = 'Completed a lesson';
                        completedAction = customProps?.lesson_title ?? '__';
                        earned_star = customProps?.star_earned ?? 0;
                        break;
                    }

                    if (modelName === 'QuizRecord' && audit.new_values.completed_at !== null) {
                        actionDescription = 'Completed a quiz';
                        completedAction = customProps?.quiz_title ?? '__';
                        earned_star = customProps?.star_earned ?? 0;
                        break;
                    }

                    // actionDescription = `Updated a ${modelName}`;
                    // const changedFields = Object.keys(audit.new_values);
                    // if (changedFields.length > 0) {
                    //     const field = changedFields[0];
                    //     actionDetails = `Changed '${field}' from '${audit.old_values[field] ?? '__'}' to '${audit.new_values[field]}'`;
                    // }

                default:
                    actionDescription = audit.event;
                    break;
            }

            return {
                fullName: fullName,
                role: role,
                action: actionDescription,
                completedAction: completedAction,
                earned_star: earned_star,
                // date: new Date(audit.created_at).toLocaleDateString(),
                date: formatDateTime(audit.created_at),
            };
            
        });
    });

    const formatDateTime = (dateTime) => {
        if (!dateTime) return '—';

        const date = new Date(dateTime);

        // Example: "October 3, 2025 - 9:00 PM"
        return date.toLocaleString('en-US', {
            month: 'long',
            day: 'numeric',
            year: 'numeric',
            hour: 'numeric',
            minute: '2-digit',
            hour12: true,
        });
    };


    const filterDate = ref(null);
    watch(filterDate, (newDate) => {
        if(newDate){
            router.get(route('teacher.index'), {
                filterDate: newDate
            },{
                preserveState: true,
                replace: true
            });

        }else{
            router.get(route('teacher.index'), { filterDate: null });
        }
    });







    


    onMounted(()=>{
        window.bgm.muted = true;
        console.log("Total student: ", props.total_students);
        console.log("Quiz created: ", props.quiz_created);
        console.log("Audits data: ", props.audits);
        console.log("Profile pic: ", props.profile_pic);
    });


</script>