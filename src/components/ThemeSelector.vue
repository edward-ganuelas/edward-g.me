<template>
    <div class="flex gap-2" role="group" aria-label="Color theme">
        <IiButton
            @click="changeTheme(false)"
            class="text-sm"
            :class="{ 'ring-2 ring-white ring-offset-2 ring-offset-blue-link': !store.isDarkTheme }"
            :aria-pressed="!store.isDarkTheme"
        >
            Light
        </IiButton>
        <IiButton
            @click="changeTheme(true)"
            class="text-sm"
            :class="{ 'ring-2 ring-orange-primary ring-offset-2 ring-offset-blue-link': store.isDarkTheme }"
            :aria-pressed="store.isDarkTheme"
        >
            Dark
        </IiButton>
    </div>
</template>

<script setup>
import { useApplicationStore } from '@/store/useApplicationStore';
import { IiButton } from '@eightrayedsun/iine';

const store = useApplicationStore();
const emits = defineEmits(['clicked']);

function changeTheme(isDarkTheme) {
    store.setDarkMode(isDarkTheme);
    emits('clicked');
}
</script>
