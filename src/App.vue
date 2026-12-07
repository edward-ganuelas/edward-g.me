<template>
    <div class="min-h-screen bg-white dark:bg-dark-bg text-gray-900 dark:text-light-text">
        <header-component ref="header" />
        <main id="page-wrap" class="content-wrapper">
            <router-view />
        </main>
    </div>
</template>

<script setup>
import HeaderComponent from '@/components/Header.vue';
import _ from 'lodash';
import { onMounted } from 'vue';
import { useApplicationStore } from '@/store/useApplicationStore';

const store = useApplicationStore()

// Initialize dark mode from localStorage/HTML class on app mount
onMounted(() => {
    store.initDarkMode();
})
</script>

<style lang="scss">
@import url("https://fonts.googleapis.com/css?family=Questrial|Raleway");

html,
body {
    font-family: "Questrial", sans-serif;
    font-size: 85%;
    color: #212529;
    @media (min-width: 768px) {
        font-size: 90%;
    }
    @media (min-width: 1024px) {
        font-size: 100%;
    }
}
body, #app{
}
#app {
    min-height: 100vh;
}
h1,
h2,
h3,
h4 {
    font-family: "Raleway", sans-serif;
}
a {
    color: #0066ff;
}

:global(.dark) a {
    color: #0066ff;
}
.dissapear {
    display: none;
}

.shadow {
    box-shadow: 0 1px 3px rgba(0, 0, 0, 0.12), 0 1px 2px rgba(0, 0, 0, 0.24);
    transition: all 0.3s cubic-bezier(0.25, 0.8, 0.25, 1);
    &:hover {
        box-shadow: 0 14px 28px rgba(255,153,0,0.25), 0 10px 10px rgba(255,153,0,0.22);
    }
}

.subIntro {
    margin-bottom: 18px;
}
.content-wrapper {
    display: flex;
}
.widget {
    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: center;
    height: 100%;
}
:root:root:root .bm-burger-button {
    top: auto;
    bottom: 35px;
    z-index: 999;
    position: fixed;
    @media (min-width: 1024px) {
        top: 35px;
        bottom: auto;
        position: absolute;
    }
}
.strike {
    text-decoration: line-through;
}
</style>
