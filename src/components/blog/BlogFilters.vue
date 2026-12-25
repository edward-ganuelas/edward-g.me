<template>
    <div class="filters container p-[18px]">
        <div>
            <p class="text-gray-900 dark:text-light-text mb-3">{{$t('blog.filters')}}</p>
            <div class="flex flex-wrap gap-2">
                <IiButton @click="onFilterClick('clear')" class="text-sm dark:text-light-text">
                    {{$t('blog.clear')}}
                </IiButton>
                <IiButton 
                    v-for="tag in savedTags" 
                    v-bind:id="tag.id" 
                    :key="tag.id" 
                    @click="onFilterClick(tag.tag, tag.id)" 
                    :disabled="tag.tag === filter"
                    class="text-sm dark:text-light-text">
                    {{tag.tag}}
                </IiButton>
            </div>
        </div>
    </div>
</template>

<script setup>
import { event } from 'vue-gtag';
import { useApplicationStore } from '@/store/useApplicationStore';
import { IiButton } from '@eightrayedsun/iine';
import { computed } from 'vue';

const store = useApplicationStore()

defineProps({
    savedTags: {
        type: Array,
        required: true
    }
})

const filter = computed(() => store.filter);

function onFilterClick(filterValue, tagId) {
    if (filterValue === 'clear') {
        store.filter = '';
    } else {
        store.filter = tagId;
    }
    event('click', { eventCategory: `Filter ${filterValue}`, eventAction: 'click' });
}
</script>

<!-- Add "scoped" attribute to limit CSS to this component only -->
<style scoped lang="scss">
</style>
