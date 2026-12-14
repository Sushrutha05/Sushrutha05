import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

function preloadLatinFonts() {
    const patterns = [
        /^assets\/geist-latin-wght-normal-.*\.woff2$/,
        /^assets\/geist-mono-latin-wght-normal-.*\.woff2$/,
    ];

    return {
        name: 'preload-latin-fonts',
        enforce: 'post',
        transformIndexHtml(html, ctx) {
            if (!ctx.bundle) return html;
            return Object.keys(ctx.bundle)
                .filter((file) => patterns.some((re) => re.test(file)))
                .map((file) => ({
                    tag: 'link',
                    attrs: {
                        rel: 'preload',
                        as: 'font',
                        type: 'font/woff2',
                        href: `/${file}`,
                        crossorigin: '',
                    },
                    injectTo: 'head',
                }));
        },
    };
}

// https://vitejs.dev/config/
export default defineConfig({
    plugins: [
        react(),
        preloadLatinFonts(),
    ],
    build: {
        rollupOptions: {
            output: {
                manualChunks: {
                    vendor: ['react', 'react-dom'],
                },
            },
        },
    },
})
