<template>

  <div class="w-full min-h-screen portrait:flex landscape:hidden items-center justify-center h-full w-full bg-black text-white">
    <div>
      <img :src="rotateIcon" alt="Rotate icon" class="w-20 lg:w-30 h-auto">
    </div>
  </div>

  <div 
    class="w-full h-screen overflow-hidden bg-cover bg-center portrait:hidden landscape:block overflow-hidden" 
    :style="`background-image:url(${props.background})`"
  >


    <div class="absolute inset-0 bg-black opacity-15"></div>

    

    <header class="w-full p-2">
      <nav class="w-full flex items-center justify-between">
        <div class="flex gap-x-2">
            <!-- Avatar -->
            <div class="relative flex items-center cursor-pointer" @click="viewProfile">
              <img :src="avatarBg" alt="" class="w-[100px] md:w-[110px] lg:w-[200px] h-auto">

              <div class="absolute inset-0 flex items-center gap-2 px-3">
                <img :src="displayAvatar" alt="Avatar" class="border border-gray-400 shadow-md max-w-[20px] md:max-w-[15px] lg:max-w-[40px] h-auto object-cover rounded-full">
                <span class="font-bold text-md lg:text-2xl capitalize">{{ props.username }}</span>
              </div>

            </div>

            <!-- Stars -->
            <div class="relative flex items-center">
              <img :src="starBg" alt="" class="w-[80px] md:w-[100px] lg:w-[160px] h-auto object-contain">
              <div class="absolute inset-0 flex items-center justify-center">
                <span class="text-md md:text-xl lg:text-3xl font-bold">{{ props.total_star }}</span>
              </div>
            </div>
        </div>

        <div class="hidden lg:block">
            <img :src="logo" alt="Logo" class="object-contain w-30 h-auto">
        </div>


        <div class="flex gap-x-5 items-center z-50">
            <div class="flex items-center">
              <button class="cursor-pointer" @click="viewLeaderboard">
                <img :src="rankbtn" alt="Language" class="object-contain sm:w-15 md:w-20 lg:w-30 h-auto"></img>
              </button>
              
            </div>
            
            <div class="flex items-center">
              <button class="cursor-pointer" @click="toggleDropdown">
                <img :src="engBtn" alt="Language" class="object-contain w-20 md:w-25 lg:w-45 h-auto" v-if="selectedLanguage === 'en-US'">
                <img :src="filBtn" alt="Language" class="object-contain w-20 md:w-25 lg:w-45 h-auto" v-else>
              </button>

              <div 
                class="dropdown-menu absolute top-10 md:top-13 lg:top-17 right-3 md:right-1 lg:right-5 w-20 md:w-35 lg:w-40 origin-top-right rounded-md shadow-lg bg-white ring-1 ring-black ring-opacity-5 z-50"
                v-if="isDropdownOpen"
              >
                <ul class="py-1">
                  <li
                    v-for="lang in languages"
                    :key="lang.value"
                    class="px-4 py-2 cursor-pointer hover:bg-gray-100"
                    @click="selectLanguage(lang.value)"
                  >
                    {{ lang.label }}
                  </li>
                </ul>
              </div>

                
            </div>
        </div>
        <!-- Right side (Language button) -->
        
      </nav>
    </header>

    <main>
      <slot />

      <FullScreenPrompt 
        :show="showFullscreenPrompt" 
        :enter="enterFullscreen" 
      />

    </main>
  </div>
</template>


<script setup>
  import { ref,defineProps, onMounted, defineEmits,computed } from 'vue';
  import { useI18n } from 'vue-i18n';
  import { usePlayButtonSound } from '../Composables/usePlayButtonSound';
  import FullScreenPrompt from '../Components/FullScreenPrompt.vue';
  import useFullscreen from '../Composables/useFullScreen';

  const props = defineProps({
    background: String,
    avatar: String,
    username: String,
    total_star: Number
  });


  const emit = defineEmits(['clickViewProfile', 'clickViewLeaderboard']);

  const avatarBg = 'images/common/container/profilebg.png';
  const starBg = 'images/common/container/starbg.png';
  const rankbtn = 'images/common/buttons/rankBtn.png'
  const logo = '/images/common/logo/mathtatag-logo.png';
  const engBtn = '/images/common/buttons/englishBtn.png';
  const filBtn = '/images/common/buttons/filipinoBtn.png';
  const rotateIcon = '/images/common/buttons/rotate-icon.png';

  // const  locale= useI18n({useScope: 'global'});
  const {locale } = useI18n({useScope: 'global'})

  const isDropdownOpen = ref(false);
  const selectedLanguage = ref('en-US');

  const languages = [
    { value: "en-US", label: "English" },
    { value: "fil-Tagalog", label: "Filipino" }
  ];
  
  const {playButton} = usePlayButtonSound();
  const toggleDropdown = () =>{
    playButton();
    isDropdownOpen.value = !isDropdownOpen.value;
  }

  const selectLanguage = (lang) => {
    selectedLanguage.value = lang;
    locale.value = lang; // set the value of locale to global based on selected language

    localStorage.setItem('lang', lang); // saving the selected language to local storage to persist

    console.log("Selected language:", selectedLanguage.value);
    isDropdownOpen.value = false; // close after selection
  };

  const defaultAvatar = '/images/common/avatar/panda.png';

  const displayAvatar = computed(() => {
    
    const pic = props.avatar;

    if(!pic){
      return defaultAvatar;
    }

    console.log("Pic path: ", pic);

    if (pic.startsWith('/')) {
      return pic;
    }

    return `/storage/${pic}`;
  });




  const viewProfile = () => {
    playButton();
    emit('clickViewProfile');
  }


  const viewLeaderboard = () => {
    playButton();
    emit('clickViewLeaderboard');
  }


  const { 
    showFullscreenPrompt, 
    enterFullscreen 
  } = useFullscreen();


  onMounted(() => {
    const savedLang = localStorage.getItem('lang');
    console.log("Saved Language: ", savedLang);
    if (savedLang) {
      selectedLanguage.value = savedLang;
      locale.value = savedLang; // sync locale with saved language
    }

    console.log("props pic: ", props.avatar);

  });






</script>