<template>
    <div class="blog-post w-full">
        <div class="container mt-[18px]" v-if="post !== ''">
            <div class="grid grid-cols-1 md:grid-cols-8">
                <IiCard class="col-span-full md:col-span-6 md:col-start-2 bg-white dark:bg-dark-bg border border-blue-link dark:border-[#20425B] p-6">
                    <h2 class="text-3xl font-raleway font-bold text-gray-900 dark:text-light-text mb-4">{{post.title}}</h2>
                    <author v-bind:authorId="post.created_by" v-if="post.created_by" class="mb-4" />
                    <p v-if="post.publish_date" class="text-gray-700 dark:text-light-text mb-6">{{$t('blog.publishedOn')}} {{publishedDate(post.publish_date)}}</p>
                    <div v-html="post.post" class="prose dark:prose-invert text-gray-900 dark:text-light-text"></div>
                </IiCard>
            </div>
            <div class="grid grid-cols-1 mt-6">
                <div class="col-span-full">
                    <router-link to="/blog" class="text-blue-link dark:text-blue-link underline"><i class="fas fa-caret-left mr-1"></i> {{$t('common.back')}}</router-link>
                </div>
            </div>
        </div>
    </div>
</template>

<script setup>
import moment from 'moment';
import client from '@/directus';
import Author from '@/components/blog/Author.vue';
import { IiCard } from '@eightrayedsun/iine';
import _ from 'lodash';
import { pageview } from 'vue-gtag';
import { useBlog } from '@/composables/useBlog'

const { blogPosts, blogTags, tags, getPosts, getBlogTags, getTags } = useBlog();
import { ref, computed, onBeforeMount } from 'vue';

const props = defineProps({
    id: {
        type: String,
        required: true,
        default: ''
    }
});

const post = ref('');
const keywords = ref('');
const title = ref('');
const description = ref('');


function getKeyWords() {
    if (!blogTags.value) {
        return [];
    }
    const blogTags = _.cloneDeep(blogTags.value);
    const savedTags = _.cloneDeep(tags.value);
    const tagIds = blogTags.filter(blogTag => blogTag.blog_id === parseInt(props.id)).map(blogTag => blogTag.tags_id);
    return savedTags.filter(tag=> _.includes(tagIds, tag.id)).map(tag=> tag.tag).join(',');
}

function updateMetaData() {
    title.value = post.value.title;
    keywords.value = getKeyWords();
    description.value = post.value.excerpt;
}

function publishedDate(published_date) {
    return moment(published_date).format('MMM D YYYY');
}

async function getPost() {
    const response = await client.getItem('blog', props.id);
    post.value = response.data;
    updateMetaData();
}

const head = {
    title() {
        return {
            inner: title.value
        };
    },
    meta() {
        return [
            { name: 'description', content: description.value },
            { name: 'keywords', content: keywords.value }
        ];
    }
}

onBeforeMount(async () => {
    await getPost();
    await getBlogTags();
    await getTags();
    pageview({
        page: '/post',
        title: post.value.title,
        location: window.location.href
    });
})
</script>

<!-- Add "scoped" attribute to limit CSS to this component only -->
<style lang="scss" scoped>
</style>
