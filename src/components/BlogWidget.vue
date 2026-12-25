<template>
    <div class="flex justify-center items-center h-full">
        <div class="container">
            <IiCard class="bg-white dark:bg-dark-bg border border-blue-link dark:border-[#20425B]">
                <h2 class="text-2xl font-raleway font-bold text-gray-900 dark:text-light-text mb-4">
                    <span class='inline-block'><i class="fas fa-file-alt"></i></span> {{$t('blogWidget.header')}}
                </h2>
                <h3 class="text-xl font-raleway font-bold text-gray-900 dark:text-light-text mb-2">{{post.title}}</h3>
                <p class="text-gray-700 dark:text-light-text mb-3">{{post.excerpt}}</p>
                <p class="mb-2">
                    <router-link :to="{name: 'Post', params: {title: kebabTitle(post.title)}, query: {id: post.id}}" class="text-blue-link dark:text-blue-link underline">
                        {{$t('common.readMore')}}
                    </router-link>
                </p>
                <p>
                    <router-link to="/blog" class="text-blue-link dark:text-blue-link underline">
                        {{$t('blogWidget.seeMore')}}
                    </router-link>
                </p>
            </IiCard>
        </div>
    </div>
</template>

<script setup>
import { IiCard } from '@eightrayedsun/iine';
import _ from 'lodash';
import { event } from 'vue-gtag';

defineProps({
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

function kebabTitle(title) {
    return _.kebabCase(title);
}
</script>

<!-- Add "scoped" attribute to limit CSS to this component only -->
<style scoped lang="scss">
</style>
