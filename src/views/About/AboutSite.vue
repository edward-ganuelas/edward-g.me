<template>
    <div class="w-full">
        <div class="grid grid-cols-1 gap-4 mb-4">
            <div class="col-span-1">
                <h3 class="sr-only">{{$t('about.aboutSite.header')}}</h3>
            </div>
        </div>
        <div class="grid grid-cols-1 gap-4">
            <IiCard class="col-span-1 bg-white dark:bg-dark-bg border border-blue-link dark:border-[#20425B] p-4">
                <p class="text-gray-700 dark:text-light-text mb-3">{{$t('about.aboutSite.tagLine')}}</p>
                <ul class="space-y-2 text-gray-700 dark:text-light-text">
                    <li><a href="https://github.com/edward-ganuelas/hila" target="_blank" rel="noopener" class="text-blue-link dark:text-blue-link underline">Hila</a></li>
                    <li><a href="https://babeljs.io/" target="_blank" rel="noopener" class="text-blue-link dark:text-blue-link underline">Babel.js</a></li>
                    <li><a href="https://getbootstrap.com/" target="_blank" rel="noopener" class="text-blue-link dark:text-blue-link underline">Bootstrap</a></li>
                    <li><a href="https://www.chaijs.com/" target="_blank" rel="noopener" class="text-blue-link dark:text-blue-link underline">Chai.js</a></li>
                    <li><a href="https://www.docker.com/" target="_blank" rel="noopener" class="text-blue-link dark:text-blue-link underline">Docker</a></li>
                    <li><a href="https://eslint.org/" target="_blank" rel="noopener" class="text-blue-link dark:text-blue-link underline">ESLint</a></li>
                    <li><a href="https://fontawesome.com/" target="_blank" rel="noopener" class="text-blue-link dark:text-blue-link underline">Fontawesome</a>
                        <ul class="ml-4 mt-1 space-y-1">
                            <li><a href="https://fontawesome.com/license/free" target="_blank" rel="noopener" class="text-blue-link dark:text-blue-link underline">License</a></li>
                        </ul>
                    </li>
                    <li><a href="https://lodash.com/" target="_blank" rel="noopener" class="text-blue-link dark:text-blue-link underline">Lodash</a></li>
                    <li><a href="https://sass-lang.com/" target="_blank" rel="noopener" class="text-blue-link dark:text-blue-link underline">Sass</a></li>
                    <li><a href="https://code.visualstudio.com/" target="_blank" rel="noopener" class="text-blue-link dark:text-blue-link underline">Visual Studio Code</a></li>
                    <li>
                        <a href="https://vuejs.org/" target="_blank" rel="noopener" class="text-blue-link dark:text-blue-link underline">Vue.js</a>
                        <ul class="ml-4 mt-1 space-y-1">
                            <li>Vetur</li>
                            <li>Vuex</li>
                            <li>vue-router</li>
                            <li>vite</li>
                            <li>pinia</li>
                        </ul>
                    </li>
                    <li><a href="https://github.com/MatteoGabriele/vue-gtag" target="_blank" rel="noopener" class="text-blue-link dark:text-blue-link underline">vue-gtag</a></li>
                    <li><a href="https://wlada.github.io/vue-carousel-3d/" target="_blank" rel="noopener" class="text-blue-link dark:text-blue-link underline">vue-carousel-3d</a></li>
                </ul>
            </IiCard>
        </div>
    </div>
</template>

<script setup>
import { IiCard } from '@eightrayedsun/iine';

const meta = {
    title: 'About the Site',
    description: 'Personal Site of Edward Ganuelas - About the Site',
    keywords: 'developer, javascript, gaming, basketball, raptors, nba' 
};

const head =  {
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
        ]
    }
}
</script>

<!-- Add "scoped" attribute to limit CSS to this component only -->
<style scoped lang="scss">
</style>
