<template>
    <p class="blockquote text-center italic text-gray-700 dark:text-light-text my-4">
        {{tagLine}}
    </p>
</template>

<script setup>
defineProps({
    tagLine: {
        type: String,
        required: true,
        default: ''
    }
})
</script>

<!-- Add "scoped" attribute to limit CSS to this component only -->
<style scoped>
</style>
