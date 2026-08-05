<template>
    <AdminLayout 
        tab-name="Dashboard" 
        :username="props.username" 
        :profile-pic="props.profilePic ? `/storage/${props.profilePic}` : defaultAvatar"
    >

        <div class="w-full h-full p-4">
            <div class="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                <section 
                    class="rounded-xl flex flex-col shadow-md p-5"
                    :style="{ backgroundColor: '#009B50' }"
                >   
                    <div class="w-full flex items-center gap-x-20">
                        <img :src="icons[1]" alt="Applicants Icon" class="object-contain w-20 h-auto">
                        <span class="text-[50px] font-bold text-white">{{ props.total_students }}</span>
                    </div>
                    <span class="w-full flex justify-center mt-1 text-[25px] font-bold text-white">Total Students:</span>
                </section>

                <section 
                    class="rounded-xl flex flex-col shadow-md p-5"
                    :style="{ backgroundColor: '#009B50' }"
                >   
                    <div class="w-full flex items-center gap-x-20">
                        <img :src="icons[0]" alt="Applicants Icon" class="object-contain w-20 h-auto">
                        <span class="text-[50px] font-bold text-white">{{ props.total_teachers }}</span>
                    </div>
                    <span class="w-full flex justify-center mt-1 text-[25px] font-bold text-white">Total Teachers:</span>
                </section>

                <section 
                    class="rounded-xl flex flex-col shadow-md p-5"
                    :style="{ backgroundColor: '#009B50' }"
                >   
                    <div class="w-full flex items-center gap-x-20">
                        <img :src="icons[2]" alt="Applicants Icon" class="object-contain w-20 h-auto">
                        <span class="text-[50px] font-bold text-white">{{ props.total_sections }}</span>
                    </div>
                    <span class="w-full flex justify-center mt-1 text-[25px] font-bold text-white">Total Sections:</span>
                </section>
    
            </div>


            <div class="pt-10">
                <div class="flex justify-between items-center">
                    <span class="font-bold text-[24px]" style="color: #009B50;">Recent Activities</span>

                    <div class="flex items-center bg-white border border-gray-300 rounded-lg overflow-hidden shadow-md">
                        <span class="px-4 border-r text-gray-600 font-medium text-sm">Filter by date:</span>
                        <input 
                            type="date" 
                            v-model="filterDate"
                            class="p-3 outline-none flex-1 text-gray-700"
                        >
                    </div>
                </div>
                

                <div class="w-full overflow-hidden mt-3 pb-10">
                    <div class="border border-gray-300 rounded-xl shadow-xl">
                        <table class="w-full text-sm text-center border-collapse">
                            <thead style="background-color: #009B50;" class="text-white font-bold text-md lg:text-xl sticky top-0">
                                <tr>
                                    <th class="px-4 py-2 hidden sm:table-cell">Full Name</th>
                                    <th class="px-4 py-2">Role</th>
                                    <th class="px-4 py-2">Action</th>
                                    <th class="px-4 py-2">Details</th>
                                    <th class="px-4 py-2">Date</th>
                                </tr>
                            </thead>
                            <tbody class="bg-white">

                                <template v-if="readableAudit && readableAudit.length">
                                    <tr v-for="record in readableAudit" :key="record.date">
                                        <td class="px-4 py-2 text-sm lg:text-lg text-gray-800 hidden sm:table-cell">{{ record.fullName }}</td>
                                        <td class="px-4 py-2 text-sm lg:text-lg text-gray-800">{{ record.role }}</td>
                                        <td class="py-2 text-sm lg:text-lg text-gray-800">{{ record.action }}</td>
                                        <td class="py-2 text-sm lg:text-lg text-gray-800">{{ record.detail || '__' }}</td>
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

        
    </AdminLayout>
</template>

<script setup>
    import { computed, onMounted, ref, watch } from 'vue';
    import AdminLayout from '../../Layouts/AdminLayout.vue';
    import { router } from '@inertiajs/vue3';
    import { route } from 'ziggy-js';

    const icons = [
        '/icons/teachers-icon.png',
        '/icons/student-icon.png',
        '/icons/gradeLevel-section-icon.png',
        '/icons/dashboard-icon.png'
    ];
    const defaultAvatar = '/images/common/default-profile.jpg';

    const props = defineProps({
        username: String,
        profilePic:String,
        total_teachers: Number,
        total_sections: Number,
        total_students: Number,
        audits: Object
    });

    const user_profile = ref('');

    if(props.profilePic){
        user_profile.value = props.profilePic;
    }else{
        user_profile.value = defaultAvatar;
    }

    const readableAudit = computed(() => {
        if(!props.audits || props.audits.length === 0){
            return [];
        }

        return props.audits.map(audit => {
            const user = audit.user;
            let fullName = 'Unknown';
            let role = 'N/A';
            let actionDescription = 'Unknown Action';
            let actionDetails = '';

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
            const customProps = typeof audit.custom_properties === 'string'
                        ? JSON.parse(audit.custom_properties)
                        : audit.custom_properties;

            switch(audit.event){
                case 'created':
                    actionDescription = `Created new ${modelName}`;

                    if(modelName === 'Teacher' || modelName === 'Student'){
                        actionDetails = `Name: ${audit.new_values.firstName} ${audit.new_values.lastName}`;
                    }else if(modelName === 'Section'){
                        actionDetails = `Grade ${audit.new_values.grade_level_id} - ${audit.new_values.name}`
                    }else if(modelName === 'QuizSession'){
                        actionDetails = `Quiz ${customProps?.quiz_title ?? '__'}`
                    }
                    break;

                case 'updated':
                    if (modelName === 'LessonProgress' && audit.new_values.status === 'completed') {
                        actionDescription = 'Completed a lesson';
                        actionDetails = `Lesson: ${customProps?.lesson_title ?? '__'}, Star earned: ${customProps?.star_earned ?? '__'}`;
                        break;
                    }

                    else if (modelName === 'QuizRecord' && audit.new_values.completed_at !== null) {
                        actionDescription = 'Completed a quiz';
                        actionDetails = `Quiz: ${customProps?.quiz_title ?? '__'}, Score: ${customProps?.star_earned ?? '__'}`;
                        break;
                    }

                    else if(modelName === 'Quiz'){
                        if(audit.new_values.status === 'archive'){
                            actionDescription = 'Archive a quiz';
                            actionDetails = `Quiz: ${customProps?.quiz_title ?? '__'}`;
                        }else if(audit.new_values.status === 'published'){
                            actionDescription = 'Published a quiz';
                            actionDetails = `Quiz: ${customProps?.quiz_title ?? '__'}`;
                        }else if(audit.new_values.status === 'draft'){
                            actionDescription = 'Draft a quiz';
                            actionDetails = `Quiz: ${customProps?.quiz_title ?? '__'}`;
                        }
                    }else if(modelName === 'QuizSession'){
                        actionDescription = 'Ended a quiz session';
                        actionDetails = `Quiz: ${customProps?.quiz_title ?? '__'}`;
                    }else if(modelName === 'Section'){
                        actionDescription = 'Updated a section';
                        actionDetails = "N/A";
                    }
                    else{
                        actionDescription = `Updated a ${modelName}`;
                        const changedFields = Object.keys(audit.new_values);
                        if (changedFields.length > 0) {
                            const field = changedFields[0];
                            actionDetails = `Changed '${field}' from '${audit.old_values[field] ?? '__'}' to '${audit.new_values[field]}'`;
                        }
                    }
                    
                    break;
                case 'deleted':
                    actionDescription = `Deleted a ${modelName}`;
                    if(modelName === 'Teacher' || modelName === 'Student'){
                        actionDetails = `Name: ${audit.old_values.firstName} ${audit.old_values.lastName}`;
                    }
                    break;

                default:
                    actionDescription = audit.event;
                    break;
            }

            return {
                fullName: fullName,
                role: role,
                action: actionDescription,
                detail: actionDetails,
                date: new Date(audit.created_at).toLocaleDateString(),
            };
            
        });
    });

    const filterDate = ref(null);
    watch(filterDate, (newDate) => {
        if(newDate){
            router.get(route('admin.dashboard'), {
                filterDate: newDate
            },{
                preserveState: true,
                replace: true
            });

        }else{
            router.get(route('admin.dashboard'), { filterDate: null });
        }
    });




    onMounted(()=>{
        console.log("Audit: ", props.audits);
        window.bgm.muted = true;
    });

</script>