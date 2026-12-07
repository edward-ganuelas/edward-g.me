<template>
    <div class="w-full">
        <div class="grid grid-cols-1 gap-4 mb-4">
            <div class="col-span-1">
                <h3 class="sr-only">{{$t('about.bio.header')}}</h3>
            </div>
        </div>
        <div class="grid grid-cols-1 gap-4">
            <IiCard class="col-span-1 bg-white dark:bg-dark-bg border border-blue-link dark:border-[#20425B] p-4">
                <!-- <div class="card-body" v-html="$t('about.bio.content')"></div> -->
                <div>
                    <i18n-t keypath="about.bio.content.paragraph1" tag="p" class="text-gray-700 dark:text-light-text mb-3"></i18n-t>
                    <i18n-t keypath="about.bio.content.paragraph2" tag="p" class="text-gray-700 dark:text-light-text mb-3"></i18n-t>
                    <i18n-t keypath="about.bio.content.paragraph3" tag="p" class="text-gray-700 dark:text-light-text mb-3">
                        <template v-slot:twitter>
                            <a href="https://twitter.com/edward_pau" target="_blank" rel="noopener noreferrer" class="text-blue-link dark:text-blue-link underline"><i class="fab fa-twitter"></i>@edward_pau</a>
                        </template>
                        <template v-slot:instagram>
                            <a href="https://www.instagram.com/edward.g.me/" target="_blank" rel="noopener noreferrer" class="text-blue-link dark:text-blue-link underline"><i class="fab fa-instagram"></i> instagram</a>
                        </template>
                        <template v-slot:linkedIn>
                            <a href="https://www.linkedin.com/in/epganuelas/" target="_blank" rel="noopener noreferrer" class="text-blue-link dark:text-blue-link underline"><span><i class="fab fa-linkedin"></i></span>Linkedin</a>
                        </template>
                    </i18n-t>
                    <i18n-t keypath="about.bio.paragraph4" tag="p" class="text-gray-700 dark:text-light-text">
                        <template v-slot:eightRayedSun>
                            <a href="https://eightrayedsun.com/" target="_blank" rel="noopener noreferrer" class="text-blue-link dark:text-blue-link underline">EightRayedSun</a>
                        </template>
                    </i18n-t>
                </div>
            </IiCard>
        </div>
    </div>
</template>

<script setup>
import { IiCard } from '@eightrayedsun/iine';
</script>

<!-- Add "scoped" attribute to limit CSS to this component only -->
<style scoped lang="scss">
</style>
