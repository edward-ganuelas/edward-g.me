<template>
    <div class="container nav">
        <IiNav class="bg-orange-primary dark:bg-orange-600 my-2 rounded-2xl">
            <IiNavItem>
                <router-link to="/" class="text-center block dark:text-light-text">
                    <span class='block'><i class='fas fa-home'></i></span>
                    {{$t('nav.home')}}
                </router-link>
            </IiNavItem>
            <IiNavItem>
                <router-link to="/about" class="text-center block dark:text-light-text">
                    <span class='block'><i class="fas fa-info-circle"></i></span>
                    {{$t('nav.about')}}
                </router-link>
            </IiNavItem>
            <IiNavItem>
                <router-link to="/music" class="text-center block dark:text-light-text">
                    <span class="block"><i class="fas fa-music"></i></span>
                    {{$t('nav.music')}}
                </router-link>
            </IiNavItem>
            <IiNavItem>
                <router-link to="/gaming" class="text-center block dark:text-light-text">
                    <span class="block"><i class="fas fa-gamepad"></i></span>
                    {{$t('nav.gaming')}}
                </router-link>
            </IiNavItem>
            <IiNavItem>
                <a href="https://www.linkedin.com/in/epganuelas/" target="_blank" rel="noopener noreferrer" @click="tracking('linkedin')" class="text-center block dark:text-light-text">
                <span class='block'><i class='fab fa-linkedin'></i></span>
                    Linkedin
                </a>
            </IiNavItem>
            <IiNavItem>
                <a href="https://github.com/edward-ganuelas" target="_blank" rel="noopener noreferrer" @click="tracking('github')" class="text-center block dark:text-light-text">
                    <span class='block'><i class='fab fa-github'></i></span>
                    Github
                </a>
            </IiNavItem>
            <IiNavItem>
                <a href="https://eightrayedsun.com/" target="_blank" rel="noopener noreferrer" @click="tracking('eightrayedsun')" class="text-center block dark:text-light-text">
                    <span class='block'><i class="fas fa-sun"></i></span>
                    EightRayedSun
                </a>
            </IiNavItem>
        </IiNav>
    </div>
</template>

<script setup>
import { event } from 'vue-gtag';
import { IiNav, IiNavItem } from '@eightrayedsun/iine';

function tracking(site) {
    event('click', {
        eventCategory: `Clicked ${site}`,
        eventAction: 'click'
    });
}
</script>

<!-- Add "scoped" attribute to limit CSS to this component only -->
<style lang="scss" scoped>
</style>
