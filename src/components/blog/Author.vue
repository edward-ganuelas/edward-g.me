<template>
    <p class="author text-sm text-gray-600 dark:text-light-text mb-3" v-if="author">{{author.name}}</p>
</template>

<script setup>
import client from '@/directus';
import Author from '@/classes/author';
import { ref, onBeforeMount } from 'vue';

const props = defineProps({
    authorId: {
        type: [String, Number],
        required: true
    }
});

const author = ref(null);

async function getAuthor() {
    return client.getUser(props.authorId, {
        fields: ['first_name', 'last_name']
    });
}

onBeforeMount(async () => {
    const response = await getAuthor();
    author.value = new Author(response.data.first_name, response.data.last_name);
});
</script>

<!-- Add "scoped" attribute to limit CSS to this component only -->
<style lang="scss" scoped>
</style>
