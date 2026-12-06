import { defineStore } from "pinia";
import { ref, watch } from "vue";

export const useApplicationStore = defineStore('application', () => {
    const blogPosts = ref('');
    const blogTags = ref('');
    const tags = ref('');
    const filter = ref('');
    const isDarkTheme = ref(false);

    // Initialize isDarkTheme from HTML .dark class
    function initDarkMode() {
        const html = document.documentElement;
        isDarkTheme.value = html.classList.contains('dark');
    }

    // Keep store in sync with HTML .dark class
    watch(isDarkTheme, (newVal) => {
        const html = document.documentElement;
        if (newVal) {
            html.classList.add('dark');
        } else {
            html.classList.remove('dark');
        }
    });

    return { blogPosts, blogTags, tags, filter, isDarkTheme, initDarkMode }
})