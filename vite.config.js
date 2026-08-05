import { defineConfig } from 'vite';
import laravel from 'laravel-vite-plugin';
import tailwindcss from '@tailwindcss/vite';
import vue from '@vitejs/plugin-vue'; 

export default defineConfig({
    plugins: [
        vue(),
        laravel({
            input: ['resources/css/app.css', 'resources/js/app.js'],
            refresh: true,
        }),
        tailwindcss(),
    ],

    // server: {
    //     host: '0.0.0.0',
    //     port: 5173,
    //     cors: true,  
    //     hmr: {
    //         host: '192.168.0.103', // your IPv4
    //     },
    // },


    // server: {
    //     host: '0.0.0.0',
    //     port: 5173,
    //     cors: true,  
    //     hmr: {
    //         host: '192.168.100.15', // your IPv4
    //     },
    // },

    // server: {
    //     host: '0.0.0.0',
    //     port: 5173,
    //     cors: true,  
    //     hmr: {
    //         host: '192.168.0.120', // your IPv4
    //     },
    // },



});
