import './bootstrap';

import { createApp, h } from 'vue'
import { createInertiaApp } from '@inertiajs/vue3'
import { createI18n } from 'vue-i18n';
import english from './lang/english/english';
import filipino from './lang/filipino/filipino';

createInertiaApp({
  resolve: name => {
    const pages = import.meta.glob('./Pages/**/*.vue', { eager: true })
    return pages[`./Pages/${name}.vue`]
  },
  setup({ el, App, props, plugin }) {

    const savedLang = localStorage.getItem('lang') || 'en-US';
    const i18n = createI18n({
      legacy:false,
      locale: savedLang,
      fallbackLocale: 'en-US',
      messages: {
        'en-US': english.messages,
        'fil-Tagalog': filipino.messages
      }
    });

    //initiate the bgm globally!!
    const bgm = new Audio('/audio/common/bgm/bgmusic.mp3')
    bgm.loop = true
    bgm.preload = 'auto'
    bgm.playsInline = true
    bgm.volume = 0.5

    window.bgm = bgm; //expose bgm globally 

    const startOnce = async () => {
      try { 
        await bgm.play(); 
      } catch (_) {

      }
      // listeners with {once:true} auto-remove; no need to remove manually
    };


    createApp({ render: () => h(App, props) })
    .use(plugin)
    .use(i18n)
    .mount(el);

    window.addEventListener('pointerdown', startOnce, { once: true });
    window.addEventListener('keydown', startOnce, { once: true });
  },
})