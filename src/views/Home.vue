<template>
    <div class="container mx-auto max-w-6xl px-4 py-8 flex-1 self-center">
        <div class="grid grid-cols-1 md:grid-cols-8 gap-4 mb-6">
            <div class="col-span-full md:col-span-6 md:col-start-2">
                <!-- <img src="../../assets/profile.jpg" class="w-32 h-32 border border-white rounded-lg mb-4" alt="Edward Ganuelas" v-if="false" /> -->
                <h2 class="text-3xl font-raleway font-bold text-gray-900 dark:text-light-text mb-2">{{$t('home.header')}}</h2>
            </div>
        </div>
        <div class="grid grid-cols-1 gap-4 mb-4" v-if="latestPersonalPost">
            <div class="col-span-1">
                <div class="grid grid-cols-1 md:grid-cols-8 gap-4">
                    <IiCard class="col-span-full md:col-span-6 md:col-start-2 bg-white dark:bg-dark-bg border border-blue-link dark:border-[#20425B] p-0">
                        <div v-if="latestPersonalPost" class="p-4">
                            <blog-widget :post="latestPersonalPost" />
                            <spinner :spin="spin" />
                        </div>
                    </IiCard>
                </div>
            </div>
        </div>
        <div class="grid grid-cols-1 gap-4" v-if="latestTechPost">
            <div class="col-span-1">
                <div class="grid grid-cols-1 md:grid-cols-8 gap-4">
                    <IiCard class="col-span-full md:col-span-6 md:col-start-2 bg-white dark:bg-dark-bg border border-blue-link dark:border-[#20425B] p-0">
                        <div v-if="latestTechPost" class="p-4">
                            <development-news :post="latestTechPost" />
                            <spinner :spin="spin" />
                        </div>
                    </IiCard>
                </div>
            </div>
        </div>
        <div class="grid grid-cols-1 md:grid-cols-8 gap-4 text-center" v-if="disableBlog === true">
            <div class="col-span-full md:col-span-6 md:col-start-2">
                <p class="text-gray-700 dark:text-light-text">The blog is currently disabled</p>
            </div>
        </div>
    </div>
</template>

<script setup>
import DevelopmentNews from '@/components/DevelopmentNews.vue';
import BlogWidget from '@/components/BlogWidget.vue';
import Spinner from '@/components/Spinner.vue';
import { IiCard } from '@eightrayedsun/iine';
import moment from 'moment';
import _ from 'lodash';
import client from '@/directus';

import { ref, computed, onBeforeMount } from 'vue';

const BLOG_TYPES = Object.freeze({
    TECH: 'tech',
    PERSONAL: 'personal'
});

const content = ref('');
const meta =  {
    title: 'Home',
    description: 'Personal Site of Edward Ganuelas',
    keywords: 'developer, javascript, photography, filipino, blog, nikon, gaming, basketball, raptors, nba, wrestling, wwe',
};
const blogPosts = ref({});
const spin = ref(false);
const disableBlog = ref(true);
const disableTechPost = ref(true);

async function getAllPosts() {
    if (disableBlog.value === true) {
        return;
    }
    spin.value = true;
    const response = await client.getItems('blog');
    blogPosts.value = Object.freeze(response.data);
    spin.value = false;
}

const personalPosts = computed(() => {
    if (!_.isObject(blogPosts.value)){
        return [];
    }
    const posts = _.cloneDeep(blogPosts.value);
    return posts.filter(post => post.blog_type === BLOG_TYPES.PERSONAL);
});
const techPost = computed(() => {
    if (!_.isObject(blogPosts.value)){
        return [];
    }
    const posts = _.cloneDeep(blogPosts.value);
    return posts.filter(post => post.blog_type === BLOG_TYPES.TECH);
});
const latestPersonalPost = computed(() =>{
    if (disableBlog.value === true) {
        return null;
    }
    const posts = personalPosts.value || [];
    return _.orderBy(posts, (o) => moment(o.publish_date, 'YYYY-MM-D').unix(), ['desc'])[0];
});
const latestTechPost = computed(() => {
    if (disableTechPost.value === true) {
        return null;
    }
    const posts = techPost.value || [];
    return _.orderBy(posts, (o) => moment(o.publish_date, 'YYYY-MM-D').unix(), ['desc'])[0];
})

const head = computed(() => {
    return {
        title() {
            return {
                inner: meta.title
            };
        },
        meta() {
            return [
                { name: 'description', content: meta.description, id: 'description' },
                { name: 'keywords', content: meta.keywords, id: 'keywords' }
            ];
        }
    }
})

onBeforeMount(async () => {
    await getAllPosts();
})
</script>

<!-- Add "scoped" attribute to limit CSS to this component only -->
<style scoped lang="scss">
</style>
