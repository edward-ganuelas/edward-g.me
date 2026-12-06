<template>
    <IiHeader class="bg-blue-link dark:bg-blue-600">
        <router-link to="/" class="text-gray-900 dark:text-light-text no-underline font-bold">
            <svg width="200" height="60">
                <text x="0" y="40">edward-g.me</text>
            </svg>
        </router-link>
        <div class="text-base font-questrial font-normal block lg:mt-6 dark:text-light-text">{{content.subHero}}</div>
        <tag-line :tagLine=selectedTagLine />
    </IiHeader>
</template>

<script setup>
import hila from '@eightrayedsun/hila';
import _ from 'lodash';
import TagLine from '@/components/TagLine.vue';
import { IiHeader } from '@eightrayedsun/iine';
import { ref, onBeforeMount } from 'vue';
import { useRouter } from 'vue-router'

const router = useRouter()

const content = ref('');
const tagLines = ref([]);
const selectedTagLine = ref('');
const taglineIterator = ref({});

async function getContent() {
    hila.get('static/json/header.json').then((x) => {
        content.value = x.data.content;
        tagLines.value = x.data.content.tagLines;
        setTagLine();
    });
}

function *tagLineGenerator() {
    const _tagLines = _.shuffle(_.cloneDeep(tagLines.value));
    for (let i = 0; i < _tagLines.length; i++) {
        yield _tagLines[i];
    }
}

function initializeGenerator() {
    taglineIterator.value = tagLineGenerator();
    selectedTagLine.value = taglineIterator.value.next().value;
}

function setTagLine() {
    const iterator = taglineIterator.value.next();
    if (iterator.done) {
        return initializeGenerator();
    }
    selectedTagLine.value = iterator.value;
}

onBeforeMount(() => {
    getContent();
    initializeGenerator();
})
router.afterEach(()=>{
    setTagLine();
});
</script>

<!-- Add 'scoped' attribute to limit CSS to this component only -->
<style scoped lang="scss">
</style>
