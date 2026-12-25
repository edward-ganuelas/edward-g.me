<template>
    <div class="container mx-auto max-w-6xl px-4 py-8">
        <div class="grid grid-cols-1 md:grid-cols-8 gap-4 mb-6">
            <div class="col-span-full md:col-span-6 md:col-start-2">
                <!-- <img src="../../assets/profile.jpg" class="w-32 h-32 border border-white rounded-lg mb-4" alt="Edward Ganuelas" v-if="false" /> -->
                <h2 class="text-3xl font-raleway font-bold text-gray-900 dark:text-light-text mb-2">{{$t('music.header')}}</h2>
            </div>
        </div>
        <div class="grid grid-cols-1 md:grid-cols-8 gap-4">
            <div class="col-span-full md:col-span-6 md:col-start-2">
                <h3 class="sr-only">{{$t('music.header')}}</h3>
            </div>
            <IiCard class="col-span-full md:col-span-6 md:col-start-2 bg-white dark:bg-dark-bg border border-blue-link dark:border-[#20425B] p-4">
                <div class="text-gray-700 dark:text-light-text" v-html="$t('music.mainContent')"></div>
            </IiCard>
            <div class="col-span-full md:col-span-6 md:col-start-2">
                <h4 class="text-lg font-raleway font-bold text-gray-900 dark:text-light-text mt-6 mb-3">{{$t('music.thumbsUp')}}</h4>
            </div>
            <div class="col-span-full md:col-span-6 md:col-start-2">
                <iframe src="https://open.spotify.com/embed/playlist/2x1J9ljH70wgHi1Amwezhj" width="100%" height="380" frameborder="0" allowtransparency="true" allow="encrypted-media"></iframe>
            </div>
        </div>
    </div>
</template>

<script setup>
import { IiCard } from '@eightrayedsun/iine';
</script>

<!-- Add "scoped" attribute to limit CSS to this component only -->
<style scoped lang="scss">
</style>
