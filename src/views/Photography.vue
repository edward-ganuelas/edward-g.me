<template>
    <div class="container mx-auto max-w-6xl px-4 py-8">
        <div class="grid grid-cols-1 md:grid-cols-8 gap-4 mb-6">
            <div class="col-span-full md:col-span-6 md:col-start-2">
                <h2 class="text-3xl font-raleway font-bold text-gray-900 dark:text-light-text mb-2">{{$t('photography.header')}}</h2>
                <h3 class="text-xl font-raleway text-gray-700 dark:text-light-text">{{$t('photography.subHeader')}}</h3>
            </div>
        </div>
        <div class="grid grid-cols-1 md:grid-cols-8 gap-4 mb-6 border-t border-blue-link dark:border-[#20425B] py-4">
            <div class="col-span-full md:col-span-6 md:col-start-2">
                <nav class="w-full">
                    <ul class="flex flex-wrap gap-0">
                        <li class="flex-1 text-center border-r border-blue-link dark:border-[#20425B] last:border-r-0">
                            <router-link 
                                to="/photography" 
                                class="text-blue-link dark:text-blue-link hover:underline block py-2"
                                :class="$route.path === '/photography' || $route.path === '/photography/' ? 'text-gray-900 dark:text-light-text cursor-default no-underline' : ''"
                            >
                                <span class="text-lg mr-2"><i class="fas fa-images"></i></span>
                                {{$t('photography.nav.photos')}}
                            </router-link>
                        </li>
                        <li class="flex-1 text-center border-r border-blue-link dark:border-[#20425B] last:border-r-0">
                            <router-link 
                                to="/photography/gear" 
                                class="text-blue-link dark:text-blue-link hover:underline block py-2"
                                :class="$route.path === '/photography/gear' ? 'text-gray-900 dark:text-light-text cursor-default no-underline' : ''"
                            >
                                <span class="text-lg mr-2"><i class="fas fa-camera"></i></span>
                                {{$t('photography.nav.gear')}}
                            </router-link>
                        </li>
                        <li class="flex-1 text-center border-r border-blue-link dark:border-[#20425B] last:border-r-0" v-if="false">
                            <router-link 
                                to="/photography/projects" 
                                class="text-blue-link dark:text-blue-link hover:underline block py-2"
                            >
                                {{$t('photography.nav.photoProjects')}}
                            </router-link>
                        </li>
                    </ul>
                </nav>
            </div>
        </div>
        <router-view  v-slot="{ Component }">
            <keep-alive>
                <component :is="Component" />
            </keep-alive>
        </router-view>
    </div>
</template>

<script setup>
import { useRoute } from 'vue-router';

const route = useRoute();

const meta = {
    title: 'Photography',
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
            { name: 'keywords', content: meta.keywords, id: 'keywords' }
        ];
    }
};
</script>

<!-- Add "scoped" attribute to limit CSS to this component only -->
<style scoped lang="scss">
</style>
