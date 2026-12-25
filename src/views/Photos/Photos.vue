<template>
    <div class="container mx-auto max-w-6xl px-4 py-8">
        <div class="grid grid-cols-1 gap-4 mb-6">
            <div class="col-span-1">
                <h3 class="sr-only">Photos</h3>
            </div>
        </div>
        <div class="grid grid-cols-1 md:grid-cols-8 gap-4 mb-6">
            <div class="col-span-full md:col-span-6 md:col-start-2 text-gray-700 dark:text-light-text" v-html="$t('photography.photos.content')">
            </div>
        </div>
        <div class="grid grid-cols-1 md:grid-cols-8 gap-4 mb-6">
            <div class="col-span-full md:col-span-6 md:col-start-2 flex gap-2 justify-center">
                <IiButton 
                    class="px-4 py-2 rounded"
                    :class="toggle === 'bnw' ? 'bg-black text-white dark:bg-black dark:text-white' : 'bg-gray-200 text-gray-900 dark:bg-gray-700 dark:text-light-text hover:bg-gray-300 dark:hover:bg-gray-600'"
                    @click="toggle = 'bnw'; instagram()"
                >
                    {{$t('photography.photos.bnw')}}
                </IiButton>
                <IiButton 
                    class="px-4 py-2 rounded"
                    :class="toggle === 'colour' ? 'bg-blue-link text-orange-primary dark:bg-blue-link dark:text-orange-primary' : 'bg-gray-200 text-gray-900 dark:bg-gray-700 dark:text-light-text hover:bg-gray-300 dark:hover:bg-gray-600'"
                    @click="toggle = 'colour'; instagram()"
                >
                    {{$t('photography.photos.colour')}}
                </IiButton>
            </div>
        </div>
        <transition name="fade" leave-active-class="dissapear" appear>
            <image-grid :images="bnw" v-if="toggle === 'bnw'" activeClass="bnw" key="bnw" />
            <image-grid :images="colour" v-else activeClass="colour" key="colour" />
        </transition>
    </div>
</template>

<script setup>
import { IiButton } from '@eightrayedsun/iine';
import ImageGrid from '@/components/ImageGrid.vue';
import client from '@/directus';
import _ from 'lodash';
import { event } from 'vue-gtag';
import { ref, onBeforeMount } from 'vue';

const bnw = ref({
    images: [],
    title: 'B&W',
});
const colour = ref({
    images: [],
    title: 'Colour'
});
const toggle = ref('bnw');

function instagram() {
    event('toggle', {
        eventCategory: `Instagram`,
        eventAction: 'click'
    });
}

async function getImages() {
    const images = await client.getItems('photos');
    const groupedImages = _.groupBy(images.data, image => image.category);
    bnw.value.images = groupedImages.bnw || [];
    colour.value.images = groupedImages.colour || [];
}

onBeforeMount(() => {
    getImages();
});
</script>

<!-- Add "scoped" attribute to limit CSS to this component only -->
<style scoped lang="scss">
</style>
