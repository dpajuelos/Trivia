import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import laravel from 'laravel-vite-plugin';
import path from 'path';
import { defineConfig } from 'vite';

export default defineConfig({
    plugins: [
        laravel({
            input: ['resources/js/app.tsx'],
            refresh: true,
        }),
        react(),
        tailwindcss(),
    ],
    resolve: {
        alias: {
            '@': path.resolve(__dirname, 'resources/js'),
            '@Components': path.resolve(__dirname, 'resources/js/Components'),
            '@Pages': path.resolve(__dirname, 'resources/js/pages'),
            '@Layouts': path.resolve(
                __dirname,
                'resources/js/Components/Layouts',
            ),
            '@UI': path.resolve(__dirname, 'resources/js/Components/UI'),
        },
    },
});
