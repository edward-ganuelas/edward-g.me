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
                <IiTabs
                    id="about-tabs"
                    label="About sections"
                    :tabs="aboutTabs"
                    :model-value="activeTab"
                    @update:model-value="selectTab"
                    class="w-full [&_.iine-tablist]:justify-stretch [&_.iine-tab]:flex-1 [&_.iine-tab]:text-blue-link dark:[&_.iine-tab]:text-blue-300"
                >
                    <template #bio>
                        <router-view v-if="activeTab === 'bio'" />
                    </template>
                    <template #about-site>
                        <router-view v-if="activeTab === 'about-site'" />
                    </template>
                </IiTabs>
            </div>
        </div>
    </div>
</template>

<script setup>
import { computed } from 'vue';
import { useI18n } from 'vue-i18n';
import { useRoute, useRouter } from 'vue-router';
import { IiTabs } from '@eightrayedsun/iine';

const route = useRoute();
const router = useRouter();
const { t } = useI18n();
const aboutTabs = computed(() => [
    { id: 'bio', label: t('about.nav.bio') },
    { id: 'about-site', label: t('about.nav.aboutSite') }
]);
const activeTab = computed(() => route.name === 'AboutSite' ? 'about-site' : 'bio');

function selectTab(tab) {
    router.push(tab === 'about-site' ? { name: 'AboutSite' } : { name: 'Bio' });
}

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
