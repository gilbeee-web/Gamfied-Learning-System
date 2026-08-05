<template>

  <div class="portrait:flex landscape:hidden items-center justify-center h-screen w-full bg-black text-white">
    <div>
      <img :src="rotateIcon" alt="Rotate icon" class="w-20 lg:w-30 h-auto">
    </div>
  </div>

  <div class="w-full h-screen overflow-hidden bg-cover bg-center portrait:hidden landscape:block" :style="`background-image:url(${background})`">
    <div class="absolute w-full flex justify-center">
      <img :src="logo" alt="" class="object-contain w-40 lg:w-100 h-auto mt-5">
    </div>

    <div class="w-full min-h-screen flex justify-center items-center" v-if="!isLogin">
      <button 
        class="cursor-pointer transition-transform duration-200 hover:scale-110"
        @click="openLoginForm('loginCredentials')"
      >
        <img :src="playButtonImg" alt="" class="object-contain w-30 lg:w-65 h-auto"></img>
      </button>
      
    </div>

    <div class="absolute w-full flex justify-center items-center gap-x-0 bottom-2 lg:bottom-5">
      <img :src="character" alt="npc character" v-for="character in npc" class="object-contain  w-[80px] lg:w-50 h-auto">
    </div>


    <div class="w-full flex justify-center items-center z-50" v-if="isLogin">
      <div class="relative flex justify-center items-center mt-10 md:mt-[2%] lg:mt-20">

        <img :src="loginBg" alt="" class="object-contain w-65 md:w-70 lg:w-130 h-auto">
        <button
            class="absolute top-5 right-[-0.5rem] z-30 cursor-pointer transition-transform duration-200 hover:scale-110"
            @click="isLogin = false"
            aria-label="Close"
          >
            <img :src="crossBtn" alt="" class="w-10 lg:w-20 h-auto" />
        </button>
        
        <div class="w-full absolute inset-0 flex justify-center items-center">

          <div 
            class="flex flex-col justify-center items-center mt-[30%] md:mt-[25%] gap-y-2 lg:gap-y-3" 
            v-if="isLogin && isLoginCredentials" 
            @keydown.enter.prevent="submitLogin"
          >

            <div class="flex flex-col lg:gap-2 w-full px-5">
              <label for="username" class="text-sm md:text-md lg:text-3xl font-bold text-white">Username:</label>
              <input
                v-model="loginForm.username"
                id="username"
                type="text"
                placeholder="Enter username"
                class="
                  px-4 py-2 font-bold
                  rounded-[50px] border-[5px] border-black shadow-md
                  focus:border-indigo-500 focus:ring focus:ring-indigo-200
                  bg-white w-full text-center lg:text-2xl h-[40px] md:h-[45px] lg:h-[70px]
                "
              />
            </div>

            <div class="flex flex-col lg:gap-2 w-full px-5">
              <label for="password" class="text-sm md:text-md lg:text-3xl font-bold text-white">Password:</label>

              <input
                v-model="loginForm.password"
                id="password"
                type="password"
                placeholder="Enter password"
                class="
                  px-4 py-2
                  rounded-[50px] border-[5px] border-black shadow-md
                  focus:border-indigo-500 focus:ring focus:ring-indigo-200
                  bg-white w-full text-center font-bold lg:text-2xl h-[40px] md:h-[45px] lg:h-[70px]
                "
              />
            </div>

            <div 
              class="w-full flex flex-col justify-center items-center gap-y-3 lg:mt-5 pb-3 lg:pb-5"
            >
              <div class="flex justify-center items-center gap-x-10">

                <button
                  @click="closeLoginForm"
                  class="cursor-pointer transition-transform duration-200 hover:scale-110"
                >
                  <img 
                    :src="backButton" alt="" 
                    class="object-contain w-20 md:w-[80px] lg:w-45 h-auto" 
                  >
                </button>

                <button
                  @click="submitLogin"
                  type="button"
                  class="cursor-pointer transition-transform duration-200 hover:scale-110"
                >
                  <img 
                    :src="submitButton" alt="" 
                    class="object-contain w-20 md:w-[80px] lg:w-45 h-auto"
                    
                  >
                </button>

              </div>
              
              <div>
                <button 
                  @click="openLoginForm('forgotPass')"
                  class="cursor-pointer hover:text-green-500"
                >
                  <span class="text-sm lg:text-lg text-white font-bold">Forgot password?</span>
                </button>
              </div>

              

            </div>
          </div>


          <div 
            class="absolute inset-0 flex justify-center items-center mt-5 lg:mt-15" 
            v-if="isLogin && isForgotPass"
            @keydown.enter.prevent="verifyUsername"
          >

            <div class="w-full flex flex-col gap-y-5 justify-center items-center" v-if="!isVerifyUsername">
              <div class="flex flex-col lg:gap-2 w-[80%] px-5">
                <label for="usernameVerify" class="text-lg lg:text-3xl font-bold text-white">Verify Username:</label>

                <input
                  v-model="usernameVerify"
                  id="usernameVerify"
                  type="username"
                  placeholder="Enter username"
                  class="
                    px-4 py-2
                    rounded-[50px] border-[5px] border-black shadow-md
                    focus:border-indigo-500 focus:ring focus:ring-indigo-200
                    bg-white w-full text-center font-bold lg:text-2xl h-[45px] lg:h-[70px]
                  "
                />
              </div>


              <div 
                class="flex justify-center items-center gap-x-10"
              >

                <button
                  @click="openLoginForm('loginCredentials')"
                  class="cursor-pointer transition-transform duration-200 hover:scale-110"
                >
                  <img 
                    :src="backButton" alt="" 
                    class="object-contain w-20 md:w-[80px] lg:w-45 h-auto" 
                  >
                </button>

                <button
                  @click="verifyUsername"
                  type="button"
                  class="cursor-pointer transition-transform duration-200 hover:scale-110"
                >
                  <img 
                    :src="submitButton" alt="" 
                    class="object-contain w-20 md:w-[80px] lg:w-45 h-auto"
                    
                  >
                </button>

              </div>
            </div>


            <div 
              v-else
              class="w-[80%] flex flex-col gap-y-2 lg:gap-y-5 mt-5 lg:mt-0" 
              @keydown.enter.prevent="updatePassword"
            >
    
              <div class="flex flex-col lg:gap-y-2">
                <label for="new_pass" class="text-md lg:text-3xl font-bold text-white">New Password:</label>
                <input
                  v-model="changePass_form.new_password"
                  type="password"
                  id="new_pass"
                  placeholder="Enter new password"
                  class="
                    px-4 lg:px-9 py-2 lg:py-10 font-bold
                    rounded-[50px] border-[5px] border-black shadow-md
                    focus:border-indigo-500 focus:ring focus:ring-indigo-200
                    bg-white w-full text-center lg:text-[30px] lg:h-[70px]
                  "
                />

                <p v-if="changePass_form.errors.new_password" class="text-red-600 text-sm">
                  {{ changePass_form.errors.new_password }}
                </p>
              </div>

              <div class="flex flex-col lg:gap-y-2">
                <label for="new_pass_confirm" class="text-md lg:text-3xl font-bold text-white">Confirm Password:</label>
                <input
                  v-model="changePass_form.new_password_confirmation"
                  type="password"
                  id="new_pass_confirm"
                  placeholder="Confirm new password"
                  class="
                    px-4 lg:px-9 py-2 lg:py-10 font-bold
                    rounded-[50px] border-[5px] border-black shadow-md
                    focus:border-indigo-500 focus:ring focus:ring-indigo-200
                    bg-white w-full text-center lg:text-[30px] lg:h-[70px]
                  "
                />

                  <p v-if="changePass_form.errors.new_password_confirmation" class="text-red-600 text-sm">
                    {{ changePass_form.errors.new_password_confirmation }}
                  </p>
              </div>
              
              <div class="flex justify-center items-center gap-x-10">

                <button
                  @click="openLoginForm('loginCredentials')"
                  class="cursor-pointer transition-transform duration-200 hover:scale-110"
                >
                  <img 
                    :src="backButton" alt="" 
                    class="object-contain w-20 md:w-[80px] lg:w-45 h-auto" 
                  >
                </button>

                <button
                  @click="updatePassword"
                  type="button"
                  class="cursor-pointer transition-transform duration-200 hover:scale-110"
                >
                  <img 
                    :src="submitButton" alt="" 
                    class="object-contain w-20 md:w-[80px] lg:w-45 h-auto"
                    
                  >
                </button>

              </div>
            
            </div>




            
          </div>


          <!-- <div class="absolute inset-0 flex flex-col justify-center items-center mt-5 lg:mt-15" v-if="isLogin && isLoginQr">
            <div class="relative flex justify-center">
              <img :src="qrContainer" alt="" class="w-[80%] object-contain">

              <div class="absolute w-[55%] h-[60%] top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
                <qrcode-stream
                  class="w-[300px] h-[300px] object-cover rounded-md overflow-hidden"
                  @detect="onDetect"
                ></qrcode-stream>
              </div>
            </div>

            <img
              :src="backButton" alt="" 
              class="object-contain w-25 lg:w-45 h-auto cursor-pointer transition-transform duration-200 hover:scale-110"
              @click="openLoginForm('loginCredentials')"
            >
          </div> -->

        </div>


       

      </div>
    </div>
  </div>

  <div>
    <FlashMessage />
  </div>

  <div>
    <FullScreenPrompt 
      :show="showFullscreenPrompt" 
      :enter="enterFullscreen" 
    />
  </div>
  

  <div v-if="isLoading">
    <LoadingContainer :status="loadingStatus" />
  </div>

  

</template>

<script setup>
  import { useForm } from '@inertiajs/vue3';
  import { onMounted, onUnmounted, ref } from 'vue';
  import { QrcodeStream } from 'vue-qrcode-reader';
  import FlashMessage from '../Components/FlashMessage.vue';
  import LoadingContainer from '../Components/container/LoadingContainer.vue';
  import useFullscreen from '../Composables/useFullScreen';
  import FullScreenPrompt from '../Components/FullScreenPrompt.vue';
  import { usePlayButtonSound } from '../Composables/usePlayButtonSound';
  import axios from 'axios';
  import { route } from 'ziggy-js';
  import Swal from 'sweetalert2';
  import Instruction from '../Components/grade1/number-operations/stage1/Instruction.vue';

  const background = '/images/common/backgrounds/landPage-bg.png';

  const npc = [
    '/assets/npc/ana.png',
    '/assets/npc/john.png',
    '/assets/npc/joseph.png',
  ];


  const playButtonImg = '/assets/buttons/play-btn.png';
  const submitButton = '/assets/buttons/submit-btn.png';
  const qrloginButton = '/assets/buttons/qrlogin-btn.png';
  const backButton = '/assets/buttons/back-btn.png';
  const crossBtn = '/images/common/buttons/crossBtn.png';
  const rotateIcon = '/images/common/buttons/rotate-icon.png';

  


  const logo = '/images/common/logo/mathtatag-logo.png';
  const loginBg = '/images/common/backgrounds/login-bg.png'

  const qrContainer = '/assets/container/qr-container.png';

  const { 
        showFullscreenPrompt, 
        enterFullscreen 
    } = useFullscreen();

  const {playButton} = usePlayButtonSound();
  

  const isLoading = ref(false);
  const loadingStatus = ref(null);
  const isLogin = ref(false);
  const isLoginCredentials = ref(false);
  
  
  const isForgotPass = ref(false);
  const openLoginForm = (loginMethod) => {
    window.bgm.muted = false;
    playButton();

    enterFullscreen();

    isLogin.value = true;

    if(loginMethod === "loginCredentials"){
      isVerifyUsername.value = false;
      isLoginCredentials.value = true;
      isForgotPass.value = false;
    }else{
      isForgotPass.value = true;
      isLoginCredentials.value = false;
    }
  }

  const closeLoginForm = () => {
    isLogin.value = false;
  }



  const loginForm = useForm({
    'username': '',
    'password': ''
  });

  
  const submitLogin = () => {

    if (!loginForm.username || !loginForm.password) {
      Swal.fire({
        title: 'Missing Information',
        text: 'Please enter both your username and password.',
        icon: 'warning',
        confirmButtonText: 'OK'
      });
      return;
    }


    isLoading.value = true;
    loadingStatus.value = "Logging in";

    setTimeout(()=>{

      loginForm.post(route('user.loginCredentials'),{
        onSuccess: () => {
          loginForm.reset();
          console.log("login form passed!");
          isLoading.value = false;
        },
        onError: () => {
          console.log("Error login");
          loginForm.reset();
          isLoading.value = false;
        }
      });

      
    },2000);
    
  }



  const isVerifyUsername = ref(false);
  const usernameVerify = ref('');
  const userId = ref(null);

  const verifyUsername = async () => {

    if(!usernameVerify.value){
      Swal.fire({
        title: 'Empty username',
        text: 'Please enter username to verify',
        icon: 'warning',
        confirmButtonText: 'OK'
      });
      return;
    }

    loadingStatus.value = 'Verifying username'
    isLoading.value = true;

    try {
      const response = await axios.post(route('user.verifyUsername'), {
        username: usernameVerify.value
      });

      if(response.data){
        userId.value = response.data;
        isVerifyUsername.value = true;
      }

    } catch (err) {
      console.log("error in verifying username: ", err);

      const message =
        err.response?.data?.error ||
        err.response?.data?.message ||
        'Failed to verify username. Please try again.';

      // Step 4: Show SweetAlert error popup
      Swal.fire({
        title: 'Error',
        text: message,
        icon: 'error',
        confirmButtonText: 'OK'
      });

      usernameVerify.value = '';

    }finally{
      setTimeout(() => {
        isLoading.value = false;
        loadingStatus.value = null;
      }, 2500);
    }

  }

  const changePass_form = useForm({
    new_password: '',
    new_password_confirmation: ''
  });

  const updatePassword = () => {

    if (changePass_form.new_password === '' || changePass_form.new_password_confirmation === '') {
      Swal.fire({
        title: 'Missing Information',
        text: 'Please enter both your new password and password cofirmation.',
        icon: 'warning',
        confirmButtonText: 'OK'
      });
      return;
    }


    loadingStatus.value = "Updating password";
    isLoading.value = true;

    if(!userId.value){
      alert("There is something wrong in updating password");
      console.log("No user id found");

      return;
    }

    setTimeout(()=>{
      changePass_form.put(route('user.updatePassword', userId.value),{
        onSuccess: () => {
          changePass_form.reset();

          //back to display login form
          isVerifyUsername.value = false;
          isLoginCredentials.value = true;
          isForgotPass.value = false;

          isLoading.value = false;

          console.log("update password form passed!");
        },
        onError: () => {
          console.log("Error updating password");
          changePass_form.reset();
          isLoading.value = false;
        }
      });

      
    },2000);
  }





  onMounted(() => {
    window.bgm.play();
    window.addEventListener('keydown', handleKeydown);
  });

  onUnmounted(() => {
    window.removeEventListener('keydown', handleKeydown);
  });


  const handleKeydown = (e) => {

    if (e.key !== "Enter") return;

    if (isLogin.value && isLoginCredentials.value) {
      submitLogin();
    } 
    else if (isForgotPass.value && !isVerifyUsername.value) {
      verifyUsername();
    } 
    else if (isForgotPass.value && isVerifyUsername.value) {
      updatePassword();
    }
  };





  // const decodedText = ref(null);
  // const errorMessage = ref(null);
  // const isLoginQr = ref(false);

  // const qrForm = useForm({
  //   'qrData': null
  // });
  
  // const onDetect = (detectedCodes) => {
  //   if (detectedCodes.length > 0) {
  //     const latestCode = detectedCodes[0].rawValue;
  //     if (latestCode !== decodedText.value){ 
  //       decodedText.value = latestCode;
  //       errorMessage.value = null; 

  //       console.log("Qr data: ", decodedText.value);

  //       qrForm.qrData = latestCode;
  //       qrForm.post(route('user.loginQr'), {
  //         onSuccess: () => {
  //          console.log("login form-qr passed")
  //         },
  //         onError: (errors) => {
  //           console.log("error loginqr: ", errors);
  //         }
  //       });
  //     }
  //   }
  // };



</script>


