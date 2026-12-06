import { defineStore } from "pinia";
import { ref, watch } from "vue";
import { applyIineTheme } from "@/theme/iine";

export const useApplicationStore = defineStore('application', () => {
    const blogPosts = ref('');
    const blogTags = ref('');
    const tags = ref('');
    const filter = ref('');
    const isDarkTheme = ref(false);

    function initDarkMode() {
        const savedTheme = localStorage.getItem('theme');
        isDarkTheme.value = savedTheme === 'dark';
        applyTheme(isDarkTheme.value);
    }

    function setDarkMode(darkMode) {
        isDarkTheme.value = darkMode;
    }

    function applyTheme(darkMode) {
        document.documentElement.classList.toggle('dark', darkMode);
        localStorage.setItem('theme', darkMode ? 'dark' : 'light');
        applyIineTheme(darkMode);
    }

    watch(isDarkTheme, applyTheme);

    return { blogPosts, blogTags, tags, filter, isDarkTheme, initDarkMode, setDarkMode }
})