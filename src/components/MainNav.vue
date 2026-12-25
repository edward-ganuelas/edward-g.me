<template>
    <IiNav
        id="main-navigation"
        label="Main navigation"
        class="w-fit rounded-2xl border border-white/25 bg-slate-950/20 p-1.5 text-white shadow-[0_6px_16px_rgb(1_6_23/18%)] max-lg:p-2 lg:w-full lg:px-4 lg:[&_.iine-nav-menu]:w-full lg:[&_.iine-nav-list]:justify-between lg:[&_.iine-nav-list]:gap-1 [&_.iine-nav-trigger]:rounded-full [&_.iine-nav-trigger]:border-2 [&_.iine-nav-trigger]:!border-[#ff9900] [&_.iine-nav-trigger]:p-2 [&_.iine-nav-trigger]:text-[#ff9900]"
    >
        <IiNavItem>
            <template #link="{ attrs }">
                <router-link to="/" v-bind="attrs" :class="navLinkClasses">
                    <span class="text-[#ff9900]"><i class='fas fa-home'></i></span>
                    {{$t('nav.home')}}
                </router-link>
            </template>
        </IiNavItem>
        <IiNavItem>
            <template #link="{ attrs }">
                <router-link to="/about" v-bind="attrs" :class="navLinkClasses">
                    <span class="text-[#ff9900]"><i class="fas fa-info-circle"></i></span>
                    {{$t('nav.about')}}
                </router-link>
            </template>
        </IiNavItem>
        <IiNavItem>
            <template #link="{ attrs }">
                <router-link to="/music" v-bind="attrs" :class="navLinkClasses">
                    <span class="text-[#ff9900]"><i class="fas fa-music"></i></span>
                    {{$t('nav.music')}}
                </router-link>
            </template>
        </IiNavItem>
        <IiNavItem>
            <template #link="{ attrs }">
                <router-link to="/gaming" v-bind="attrs" :class="navLinkClasses">
                    <span class="text-[#ff9900]"><i class="fas fa-gamepad"></i></span>
                    {{$t('nav.gaming')}}
                </router-link>
            </template>
        </IiNavItem>
        <IiNavItem href="https://www.linkedin.com/in/epganuelas/" target="_blank" rel="noopener noreferrer" @click="tracking('linkedin')" :class="navLinkClasses">
            <span class="text-[#ff9900]"><i class='fab fa-linkedin'></i></span>
            Linkedin
        </IiNavItem>
        <IiNavItem href="https://github.com/edward-ganuelas" target="_blank" rel="noopener noreferrer" @click="tracking('github')" :class="navLinkClasses">
            <span class="text-[#ff9900]"><i class='fab fa-github'></i></span>
            Github
        </IiNavItem>
        <IiNavItem href="https://eightrayedsun.com/" target="_blank" rel="noopener noreferrer" @click="tracking('eightrayedsun')" :class="navLinkClasses">
            <span class="text-[#ff9900]"><i class="fas fa-sun"></i></span>
            EightRayedSun
        </IiNavItem>
    </IiNav>
</template>

<script setup>
import { event } from 'vue-gtag';
import { IiNav, IiNavItem } from '@eightrayedsun/iine';

const navLinkClasses = 'flex min-w-14 items-center justify-center gap-2 rounded-xl px-2.5 py-2 text-center text-sm font-bold leading-[1.15] !text-gray-800 no-underline transition-colors hover:bg-blue-link/10 hover:!text-gray-950 focus-visible:bg-blue-link/10 focus-visible:!text-gray-950 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-link [&.router-link-active]:bg-blue-link/10 [&.router-link-active]:!text-gray-950 dark:!text-white dark:hover:bg-white/15 dark:hover:!text-white dark:focus-visible:bg-white/15 dark:focus-visible:!text-white dark:[&.router-link-active]:bg-white/20 dark:[&.router-link-active]:!text-white lg:!text-white lg:hover:bg-white/15 lg:hover:!text-white lg:focus-visible:bg-white/15 lg:focus-visible:!text-white lg:[&.router-link-active]:bg-white/20 lg:[&.router-link-active]:!text-white';

function tracking(site) {
    event('click', {
        eventCategory: `Clicked ${site}`,
        eventAction: 'click'
    });
}
</script>
