<template>
    <div class="container mx-auto max-w-6xl px-4 py-8">
        <div class="grid grid-cols-1 md:grid-cols-8 gap-4 mb-6">
            <div class="col-span-full md:col-span-6 md:col-start-2">
                <!-- <img src="../../assets/profile.jpg" class="w-32 h-32 border border-white rounded-lg mb-4" alt="Edward Ganuelas" v-if="false" /> -->
                <h2 class="text-3xl font-raleway font-bold text-gray-900 dark:text-light-text mb-2">{{$t('about.header')}}</h2>
                <p class="text-gray-700 dark:text-light-text">A little something, something</p>
            </div>
        </div>
        <div class="grid grid-cols-1 md:grid-cols-8 gap-4 mb-6 border-t border-blue-link dark:border-[#20425B] py-4">
            <div class="col-span-full md:col-span-6 md:col-start-2">
                <nav class="w-full">
                    <ul class="flex flex-wrap gap-0">
                        <li class="flex-1 text-center border-r border-blue-link dark:border-[#20425B] last:border-r-0">
                            <router-link 
                                to="/about/" 
                                class="text-blue-link dark:text-blue-link hover:underline block py-2"
                                :class="$route.path === '/about/' || $route.path === '/about' ? 'text-gray-900 dark:text-light-text cursor-default no-underline' : ''"
                            >
                                <span class="text-lg mr-2"><i class="fas fa-user"></i></span>
                                {{$t('about.nav.bio')}}
                            </router-link>
                        </li>
                        <!-- <li class="flex-1 text-center border-r border-blue-link dark:border-[#20425B] last:border-r-0">
                            <router-link to="/about/facts" class="text-blue-link dark:text-blue-link hover:underline block py-2">
                                <span class="text-lg mr-2"><i class="fas fa-info-circle"></i></span>
                                {{$t('about.nav.facts')}}
                            </router-link>
                        </li> -->
                        <li class="flex-1 text-center border-r border-blue-link dark:border-[#20425B] last:border-r-0">
                            <router-link 
                                to="/about/about-site" 
                                class="text-blue-link dark:text-blue-link hover:underline block py-2"
                                :class="$route.path === '/about/about-site' ? 'text-gray-900 dark:text-light-text cursor-default no-underline' : ''"
                            >
                                <span class="text-lg mr-2"><i class="fas fa-asterisk"></i></span>
                                {{$t('about.nav.aboutSite')}}
                            </router-link>
                        </li>
                    </ul>
                </nav>
            </div>
        </div>
        <div class="grid grid-cols-1 md:grid-cols-8 gap-4">
            <div class="col-span-full md:col-span-6 md:col-start-2">
                <router-view />
            </div>
        </div>
    </div>
</template>

<script setup>
import { useRoute } from 'vue-router';

const route = useRoute();
const meta =  {
    title: 'About',
    description: 'Personal Site of Edward Ganuelas',
    keywords:
        'developer, javascript, photography, filipino, blog, nikon, gaming, basketball, raptors, nba, wrestling, wwe'
};

const head = {
    title() {
        return {
            inner: meta.title
        };
    },
    meta() {
        return [
            {
                name: 'description',
                content: meta.description,
                id: 'description'
            },
            { 
                name: 'keywords', 
                content: meta.keywords, 
                id: 'keywords' 
            }
        ];
    }
};
</script>

<!-- Add "scoped" attribute to limit CSS to this component only -->
<style scoped lang="scss">
</style>
