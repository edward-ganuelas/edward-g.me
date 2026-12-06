<template>
    <div class="themeSelector">
        <div class="btn-group" role="group" aria-label="Select Your Theme">
            <button type="button" class="btn btn-light" @click="changeTheme('light')">Light</button>
            <button type="button" class="btn btn-dark" @click="changeTheme('dark')">Dark</button>
        </div>
    </div>
</template>

<script setup>
import { useApplicationStore } from '@/store/useApplicationStore';
import { onMounted } from 'vue';

const store = useApplicationStore()

const emits = defineEmits(['clicked'])

function changeTheme(theme){
    const html = document.documentElement;
    const body = document.querySelector('body');
    
    switch(theme){
    case 'light':
        store.isDarkTheme = false;
        html.classList.remove('dark');
        body.classList.replace('dark', 'light');
        localStorage.setItem('theme', 'light');
        break;
    case 'dark':
        store.isDarkTheme = true;
        html.classList.add('dark');
        body.classList.replace('light', 'dark');
        localStorage.setItem('theme', 'dark');
        break;
    }
    emits('clicked');
}

// Initialize theme from localStorage on mount
onMounted(() => {
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme) {
        changeTheme(savedTheme);
    } else if (store.isDarkTheme) {
        changeTheme('dark');
    } else {
        changeTheme('light');
    }
})
</script>

<!-- Add "scoped" attribute to limit CSS to this component only -->
<style scoped lang="scss">
.themeSelector{
    margin: 0 auto;
    width: 50%;
    text-align: center;
}
</style>
