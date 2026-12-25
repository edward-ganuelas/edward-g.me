<template>
    <div class="container mx-auto max-w-6xl px-4 py-8">
        <div class="grid grid-cols-1 md:grid-cols-8 gap-4 mb-6">
            <div class="col-span-full md:col-span-6 md:col-start-2">
                <!-- <img src="../../assets/profile.jpg" class="w-32 h-32 border border-white rounded-lg mb-4" alt="Edward Ganuelas" v-if="false" /> -->
                <h2 class="text-3xl font-raleway font-bold text-gray-900 dark:text-light-text mb-2">{{$t('gaming.header')}}</h2>
            </div>
        </div>
        <div class="grid grid-cols-1 md:grid-cols-8 gap-4">
            <div class="col-span-1">
                <h3 class="sr-only">{{$t('gaming.header')}}</h3>
            </div>
            <IiCard class="col-span-full md:col-span-6 md:col-start-2 bg-white dark:bg-dark-bg border border-blue-link dark:border-[#20425B] p-4">
                <div class="text-gray-700 dark:text-light-text" v-html="$t('gaming.mainContent')">
                </div>
            </IiCard>
            <!-- <div class="col-span-full md:col-span-6 md:col-start-2">
                <h3 class="text-xl font-raleway font-bold text-gray-900 dark:text-light-text mb-3">{{$t('gaming.currentlyPlaying')}}</h3>
            </div>
            <IiCard class="col-span-full md:col-span-6 md:col-start-2 bg-white dark:bg-dark-bg border border-blue-link dark:border-[#20425B] p-4">
                <ul class="space-y-2 text-gray-700 dark:text-light-text pl-4">
                    <li v-for="(games, index) in currentlyPlaying" v-bind:key="index" class="list-disc">
                        {{games}}
                    </li>
                </ul>
            </IiCard> -->
        </div>
    </div>
</template>

<script setup>
import { IiCard } from '@eightrayedsun/iine';
import client from '@/directus';
import { ref, onBeforeMount } from 'vue';

const currentlyPlaying = ref([]);

async function getGames() {
    const response = await client.getItems('games');
    currentlyPlaying.value = response.data.map(games => games.currently_playing);
}

onBeforeMount(async () => {
    // await getGames()
})
</script>

<style lang="scss" scoped>
</style>