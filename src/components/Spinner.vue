<template>
    <div class="row" v-if="spin">
        <div class="col-12">
            <div class="flex justify-center mx-auto w-[50px] h-10 text-[10px] my-[100px]">
                <div class="bg-gray-800 dark:bg-light-text h-full w-1.5 inline-block animate-pulse" style="animation-delay: 0s;"></div>
                <div class="bg-gray-800 dark:bg-light-text h-full w-1.5 inline-block animate-pulse" style="animation-delay: -1.1s;"></div>
                <div class="bg-gray-800 dark:bg-light-text h-full w-1.5 inline-block animate-pulse" style="animation-delay: -1s;"></div>
                <div class="bg-gray-800 dark:bg-light-text h-full w-1.5 inline-block animate-pulse" style="animation-delay: -0.9s;"></div>
                <div class="bg-gray-800 dark:bg-light-text h-full w-1.5 inline-block animate-pulse" style="animation-delay: -0.8s;"></div>
            </div>
        </div>
    </div>
</template>

<script setup>
defineProps({
    spin: {
        type: Boolean,
        required: true,
        default: false
    }
});
</script>

<!-- Add "scoped" attribute to limit CSS to this component only -->
<style scoped lang="scss">
</style>
