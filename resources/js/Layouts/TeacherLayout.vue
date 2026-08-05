<template>
    <div class="flex h-screen w-full overflow-hidden" style="background-color: #EEF2FF;">
        <div 
            :class="[
                'shadow-2xl text-white font-berlin transition-transform duration-300 fixed z-30 inset-y-0 left-0 w-64 transform lg:translate-x-0 lg:relative',
                sideBarOpen ? 'translate-x-0' : '-translate-x-full'
                
            ]"
            style="background-color: #0B5230;"
        >
            <div class="flex justify-end mr-3 mt-3 lg:hidden" @click="closeSideBar"> 
               <img :src="closeSideBarBtn" alt="Burger Button" class="w-7 h-7 object-contain">
            </div>

            <div class="w-full flex justify-center items-center p-2 bg-white">
                <img :src="logo" alt="Logo" class="object-contain w-20 h-auto">
            </div>
        
            <nav class="p-4 space-y-5">
                <Link 
                    :href="route('teacher.index')" 
                    class="block p-2 rounded hover:bg-green-500 flex gap-x-4 items-center"
                    :class="{ 'bg-green-500': isActive('teacher.index'), 'hover:bg-green-500': !isActive('teacher.index') }"
                >
                    <img :src="icons[0]" alt="" class="object-contain w-8 h-8">
                    Dashboard
                </Link>
                <Link 
                    :href="route('teacher.myStudent')" 
                    class="block p-2 rounded hover:bg-green-500 flex gap-x-4 items-center"
                    :class="{ 'bg-green-500': isActive('teacher.myStudent'), 'hover:bg-green-500': !isActive('teacher.myStudent') }"
                >
                    <img :src="icons[1]" alt="" class="object-contain w-8 h-8">
                    My Students
                </Link>
                <Link 
                    :href="route('teacher.quizzes')" 
                    class="block p-2 rounded hover:bg-green-500 flex gap-x-4 items-center"
                    :class="{ 'bg-green-500': isActive('teacher.quizzes'), 'hover:bg-green-500': !isActive('teacher.quizzes') }"
                >
                    <img :src="icons[2]" alt="" class="object-contain w-8 h-8">
                    Quizzes
                </Link>
                <Link 
                    :href="route('teacher.reports')" 
                    class="block p-2 rounded hover:bg-green-500 flex gap-x-4 items-center"
                    :class="{ 'bg-green-500': isActive('teacher.reports'), 'hover:bg-green-500': !isActive('teacher.reports') }"
                >
                    <img :src="icons[3]" alt="" class="object-contain w-8 h-8">
                    Reports
                </Link>

                <form @submit.prevent="confirmLogout" class="w-full">
                    <button type="submit" class="w-full block p-2 rounded hover:bg-green-500 flex gap-x-4 items-center cursor-pointer">
                        <img :src="icons[4]" alt="" class="object-contain w-8 h-8">
                        Logout
                    </button>
                </form>

            </nav>
        </div>

        <div
            v-if="sideBarOpen"
            class="fixed inset-0 bg-[rgba(0,0,0,0.5)] bg-opacity-50 z-20 lg:hidden"
            @click="sideBarOpen = false"
        ></div>

         <!-- Main Content -->
        <div class="flex flex-col flex-1">
            <header class="flex items-center justify-between p-4 bg-white shadow-md lg:hidden">
                <!-- Burger Icon -->
                <button @click="sideBarOpen = true" class="p-2 rounded hover:bg-gray-200">
                    <img :src="burgerIcon" alt="Burger Button" class="w-7 h-7 object-contain">
                </button>
                <span class="font-bold text-[10px] flex items-center gap-x-2">
                    <div class="flex flex-col items-center">
                        <p class="text-lg">{{ props.username }}</p>
                        <p>Teacher</p>
                    </div>
                    <img 
                        :src="props.profile_pic ? `/storage/${props.profile_pic}` : defaultAvatar" 
                        alt="Profile pic" 
                        class="object-contain w-10 h-auto rounded-full"
                    >
                </span>
            </header>

            <main class="flex-1 overflow-y-auto">

                <header class="w-full justify-between items-center bg-white shadow px-8 py-4 sticky top-0 z-10 hidden lg:flex">
                    <h1 class="text-2xl font-bold" :style="{color: '#009B50'}">{{props.tabName}}</h1>
                   <span class="font-bold text-[10px] flex items-center gap-x-2">
                        <div class="flex flex-col items-center">
                            <p class="text-lg">{{ props.username }}</p>
                            <p>Teacher</p>
                        </div>
                        <img :src="props.profile_pic ? `/storage/${props.profile_pic}` : defaultAvatar" alt="Profile pic" class="object-contain w-10 h-auto rounded-full">
                    </span>
                </header>

                <slot />
                <FlashMessage />
            </main>
        </div>

    </div>
</template>

<script setup>
    import { ref,watch,defineProps } from 'vue';
    import { Link, router } from '@inertiajs/vue3';
    import { usePage } from '@inertiajs/vue3';
    import { route } from "ziggy-js";
    import FlashMessage from '../Components/FlashMessage.vue';
    import Swal from 'sweetalert2';

    const burgerIcon = '/icons/burger-icon.svg';
    const closeSideBarBtn = '/icons/leftArrow-icon.svg';
    const defaultAvatar = '/images/common/default-profile.jpg'
    const logo = '/images/common/logo/mathtatag-logo.png';
    const logout = '/images/common/buttons/logoutBtn.svg';


    const icons = [
        '/icons/dashboard-icon.png',
        '/icons/student-icon.png',
        '/icons/quiz-icon.svg',
        '/icons/reports-icon.png',
        '/icons/logoutBtn.png'
    ];

    // const profilePic = ref(defaultAvatar);
    const props = defineProps({
        tabName: String,
        username: String,
        profile_pic: String
    });


    // if(props.profile_pic){
    //     profilePic.value = props.profile_pic;
    // }

    const sideBarOpen = ref(false);
    const page = usePage();

    const closeSideBar = () => {
        sideBarOpen.value = false;
    }

    watch(() => page.url, () => {
        sideBarOpen.value = false
    })

    function onKey(e) {
        if (e.key === 'Escape'){
            sideBarOpen.value = false;
        } 
    }


    const confirmLogout = async () => {
        const result = await Swal.fire({
            title: 'Are you sure?',
            text: "You will be logged out of your account.",
            icon: 'warning',
            showCancelButton: true,
            confirmButtonColor: '#ef4444',
            cancelButtonColor: '#6b7280',
            confirmButtonText: 'Yes, logout!',
            cancelButtonText: 'Cancel',
        });

        if (result.isConfirmed) {
            // Submit the logout request
            router.post(route('user.logout'));
        }

        // router.post(route('user.logout'))
    }


    function isActive(routeName) {
        const routePath = new URL(route(routeName), window.location.origin).pathname;
        return routePath === window.location.pathname;
    }



</script>