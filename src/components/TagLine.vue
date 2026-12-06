<template>
    <p class="mt-3 text-sm italic leading-[1.4] text-white/75">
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
