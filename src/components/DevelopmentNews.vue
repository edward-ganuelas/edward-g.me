<template>
    <div class="flex justify-center items-center h-full">
        <div class="container">
            <IiCard class="bg-white dark:bg-dark-bg border border-blue-link dark:border-[#20425B]">
                <h2 class="text-2xl font-raleway font-bold text-gray-900 dark:text-light-text mb-4">
                    <span class='inline-block'><i class="fas fa-laptop-code"></i></span> {{$t('developmentNews.header')}}
                </h2>
                <h3 class="text-xl font-raleway font-bold text-gray-900 dark:text-light-text mb-2">{{post.title}}</h3>
                <p class="text-gray-700 dark:text-light-text mb-3">{{post.excerpt}}</p>
                <p class="text-gray-700 dark:text-light-text">
                    {{$t('developmentNews.readMorePreLink')}} 
                    <a :href="blogLink" target="_blank" rel="noopener noreferrer" @click="tracking('eightrayedsun blog')" class="text-blue-link dark:text-blue-link underline">
                        {{$t('developmentNews.readMorePostLink')}}
                    </a>
                </p>
            </IiCard>
        </div>
    </div>
</template>

<script setup>
import { IiCard } from '@eightrayedsun/iine';
import { event } from 'vue-gtag';
import { computed } from 'vue';

const props = defineProps({
    post: {
        type: Object,
        required: true
    }
});

function tracking(site) {
    event('click', {
        eventCategory: `Clicked ${site}`,
        eventAction: 'click'
    });
}

const blogLink = computed(() => {
    return `https://eightrayedsun.com/blog/${props.post.id}`;
});
</script>

<!-- Add "scoped" attribute to limit CSS to this component only -->
<style scoped lang="scss">
</style>
