<template>
    <div class="grid grid-cols-1 md:grid-cols-8 md:gap-4">
        <div class="col-span-full md:col-span-6 md:col-start-2">  
            <h4 class="text-lg font-raleway font-bold text-gray-900 dark:text-light-text my-5">{{images.title}}</h4>
            <p class="text-gray-700 dark:text-light-text mb-3">{{$t('imageGrid.orderBy')}}</p>
            <div class="flex flex-wrap gap-2 mb-4">
                <IiButton @click="setSort(sortChoices.old)" class="text-sm dark:text-light-text"><i class="fas fa-sort-numeric-up mr-1"></i> {{$t('imageGrid.old')}}</IiButton>
                <IiButton @click="setSort(sortChoices.new)" class="text-sm dark:text-light-text"><i class="fas fa-sort-numeric-up mr-1"></i> {{$t('imageGrid.new')}}</IiButton>
                <IiButton @click="setSort(sortChoices.random)" class="text-sm dark:text-light-text"><i class="fas fa-random mr-1"></i> {{$t('imageGrid.random')}}</IiButton>
            </div>
            <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                <div v-for="image of grid" v-bind:key="image['index']" class="overflow-hidden rounded">
                    <img :src="image['url']" :alt="image['title']" v-bind:class="[image['orientation'], 'w-full h-auto object-cover']" />
                </div>
            </div>
        </div>
        <div class="col-span-full">
            <IiButton @click="addGridSize" :disabled="gridSize == numberOfImages" class="mx-auto block mt-12 text-sm dark:text-light-text">
                {{$t('imageGrid.seeMore')}} ({{remainingImages}})
            </IiButton>
        </div>
    </div>
</template>

<script setup>
import { IiButton } from '@eightrayedsun/iine';
import _ from 'lodash';
import { event } from 'vue-gtag';
import { ref, computed, watch } from 'vue';

const DEFAULT_SORT = 'old';

const props = defineProps({
    images: {
        type: Object,
        required: true
    }
});

const gridSize = ref(8);
const sort = ref(DEFAULT_SORT);

const sortChoices = Object.freeze({
    old: 'old',
    new: 'new',
    random: 'random'
});

function addGridSize() {
    gridSize.value += 4;
    if (gridSize.value > numberOfImages.value) {
        gridSize.value = numberOfImages.value;
    }
    event('click', {
        eventCategory: `Load More ${props.images.title}`,
        eventAction: 'click',
    });
}

function setSort(newSort) {
    sort.value = DEFAULT_SORT;
    sort.value = newSort;
}

const numberOfImages = computed(() => {
    return _.size(props.images.images);
});

const remainingImages = computed(() => {
    const remaining = numberOfImages.value - gridSize.value;
    return remaining < 0 ? 0 : remaining;
});

const sortedImages = computed(() => {
    if (sort.value === sortChoices.random) {
        return !_.isEmpty(props.images.images) ? _.shuffle(props.images.images) : [];
    }
    const images = !_.isEmpty(props.images.images) ? props.images.images.slice() : [];
    return images.sort((a,b) => {
        if (sort.value === 'old') {
            return a.id - b.id;
        } else if(sort.value === 'new') {
            return b.id - a.id;
        }
    });
});

const grid = computed(() => {
    return _.slice(sortedImages.value, 0, gridSize.value);
});

watch(sort, (newVal) => {
    event('switch', {
        eventCategory: `Switch Sort to ${newVal} from ${props.images.title}`,
        eventAction: 'Switch',
    });
});
</script>

<!-- Add "scoped" attribute to limit CSS to this component only -->
<style scoped lang="scss">
</style>
