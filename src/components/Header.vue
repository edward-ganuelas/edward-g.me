<template>
    <IiHeader class="bg-blue-link shadow-[0_1px_0_rgb(1_6_23/12%)] dark:bg-blue-600 lg:!flex-col lg:!items-stretch lg:!justify-start lg:px-8 lg:py-5 lg:[&_.iine-header-navigation]:w-full">
        <div class="min-w-0">
            <div class="min-w-0 lg:max-w-lg">
                <router-link
                    to="/"
                    class="font-raleway text-[1.75rem] font-bold leading-[1.1] !text-slate-50 no-underline hover:!text-orange-primary"
                >
                    edward-g.me
                </router-link>
                <div class="mt-1 text-base leading-[1.4] text-white/90">{{content.subHero}}</div>
                <tag-line :tagLine=selectedTagLine />
            </div>
        </div>
        <template #navigation>
            <main-nav />
        </template>
    </IiHeader>
</template>

<script setup>
import hila from '@eightrayedsun/hila';
import _ from 'lodash';
import TagLine from '@/components/TagLine.vue';
import MainNav from '@/components/MainNav.vue';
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
