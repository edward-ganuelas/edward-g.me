<template>
    <div class="posts w-full">
        <div class="container" v-if="blogPosts && blogPosts.length > 0">
            <div class="grid grid-cols-1 md:grid-cols-8 gap-4">
                <div class="col-span-full md:col-span-6 md:col-start-2">
                    <blog-filters :savedTags="savedTags" />
                </div>
                <div class="col-span-full md:col-span-6 md:col-start-2"> 
                    <carousel-3d :loop="false" height="350" width="350" :controlsVisible="true" :count="orderedPosts.length">
                        <slide v-for="(post, index) in orderedPosts" v-bind:key="post.id" :index="index">
                            <IiCard class="bg-white dark:bg-dark-bg border border-blue-link dark:border-[#20425B] p-4">
                                <h2 class="text-xl font-raleway font-bold text-gray-900 dark:text-light-text mb-2">{{post.title}}</h2>
                                <author v-bind:authorId="post.created_by" v-if="post.created_by" />
                                <p v-if="post.published_date" class="text-sm text-gray-700 dark:text-light-text mb-2">
                                    Published on {{publishedDate(post.published_date)}}
                                </p>
                                <ul v-if="getPostTags(post.id)" class="flex flex-wrap gap-2 p-2 w-full mb-2">
                                    <li class="text-sm text-gray-700 dark:text-light-text">Tags:</li>
                                    <li v-for="tag in getPostTags(post.id)" :key="tag.id" class="text-sm italic text-gray-600 dark:text-light-text">
                                        {{convertTagIdToTag(tag.tags_id)}}
                                    </li>
                                </ul>
                                <blockquote class="text-sm text-gray-700 dark:text-light-text italic mb-3">{{post.excerpt}}</blockquote>
                                <router-link :to="{name: 'Post', params: { title: kebabTitle(post.title) }, query: { id: post.id } }" class="text-blue-link dark:text-blue-link underline text-sm">
                                    {{$t('common.readMore')}}
                                </router-link>
                            </IiCard>
                        </slide>
                    </carousel-3d>
                </div>
            </div>
            <spinner :spin="spin" />
        </div>
    </div>
</template>

<script setup>
import { Carousel3d, Slide } from 'vue-carousel-3d';
import BlogFilters from '@/components/blog/BlogFilters.vue';
import Author from '@/components/blog/Author.vue';
import { IiCard } from '@eightrayedsun/iine';
import _ from 'lodash';
import moment from 'moment';
import Spinner from '@/components/Spinner.vue';
import { useBlog } from '@/composables/useBlog'
import { useApplicationStore } from '@/store/useApplicationStore';

import { ref, computed, onBeforeMount } from 'vue';

const { blogPosts, blogTags, tags, getPosts, getBlogTags, getTags } = useBlog();
const store = useApplicationStore()

const spin = ref(false);
const savedTags = ref([]);

function getPostTags(postId) {
    if (!blogTags.value) {
        return;
    }
    const tags = _.cloneDeep(blogTags.value);
    return tags.filter(blogTag => blogTag.blog_id === postId);
}

function convertTagIdToTag(tagId) {
    const allTags = _.cloneDeep(tags.value);
    if (!allTags) {
        return;
    }
    return _.startCase(allTags.find(tag => tag.id === tagId)['tag']);
}

function publishedDate(published_date) {
    return moment(published_date).format('MMM D YYYY');
}

function kebabTitle(title) {
    return _.kebabCase(title);
}

const filter = computed(() => store.filter);

const filteredPosts = computed(() => {
    if (filter.value === '') {
        return blogPosts.value || [];
    }
    const savedBlogTags = _.cloneDeep(blogTags.value || []);
    const filteredBlogTags = savedBlogTags.filter(blogTag => blogTag.tags_id === filter.value)
        .map(blogTag => blogTag.blog_id);
    return _.cloneDeep(blogPosts.value || []).filter(post => _.includes(filteredBlogTags, post.id));
});

const orderedPosts = computed(() => {
    return _.sortBy(filteredPosts.value, (post) => {
        return new Date(post.published_date);
    }).reverse();
});

onBeforeMount(async () => {
    blogPosts.value = await getPosts();
    blogTags.value = await getBlogTags();
    savedTags.value = await getTags();
})
</script>

<!-- Add "scoped" attribute to limit CSS to this component only -->
<style lang="scss" scoped>
</style>
