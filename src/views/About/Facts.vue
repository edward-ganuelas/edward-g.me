<template>
    <div class="w-full">
        <div class="grid grid-cols-1 gap-4 mb-4">
            <div class="col-span-1">
                <h3 class="text-xl font-raleway font-bold text-gray-900 dark:text-light-text mb-3">{{$t('about.facts.header')}}</h3>
            </div>
        </div>
        <div class="grid grid-cols-1 gap-4">
            <IiCard class="col-span-1 bg-white dark:bg-dark-bg border border-blue-link dark:border-[#20425B] p-4">
                <ul class="space-y-2 text-gray-700 dark:text-light-text pl-4">
                    <li v-for="(copy, index) in facts" v-bind:key="index" class="list-disc">{{copy}}</li>
                </ul>
            </IiCard>
        </div>
    </div>
</template>

<script setup>
import { IiCard } from '@eightrayedsun/iine';
import { useFacts } from '@/composables/useFacts';
import { onBeforeMount } from 'vue';

const { facts, getFacts } = useFacts();

onBeforeMount(() => {
    getFacts();
})

</script>

<!-- Add "scoped" attribute to limit CSS to this component only -->
<style scoped lang="scss">
</style>
