<script setup>
import { ref } from 'vue'
import { IiButton, IiCard, IiNav, IiNavItem, IiInput, IiSelect } from '@eightrayedsun/iine'

// Test state
const name = ref('')
const email = ref('')
const category = ref('vue')
const message = ref('')
const submittedData = ref(null)
const showAlert = ref(false)

function handleSubmit() {
  submittedData.value = {
    name: name.value,
    email: email.value,
    category: category.value,
    message: message.value
  }
  showAlert.value = true
  
  // Reset form
  name.value = ''
  email.value = ''
  category.value = 'vue'
  message.value = ''
  
  // Hide alert after 3 seconds
  setTimeout(() => {
    showAlert.value = false
  }, 3000)
}

function resetForm() {
  name.value = ''
  email.value = ''
  category.value = 'vue'
  message.value = ''
  submittedData.value = null
  showAlert.value = false
}
</script>

<template>
  <div class="min-h-screen bg-white dark:bg-dark-bg">
    <!-- Navigation Test -->
    <IiNav id="test-nav" label="Test navigation">
      <template #brand>
        <strong class="text-orange-primary">iiNe Test</strong>
      </template>
      <IiNavItem href="#cards">Cards</IiNavItem>
      <IiNavItem href="#buttons">Buttons</IiNavItem>
      <IiNavItem href="#form">Form</IiNavItem>
    </IiNav>

    <!-- Main Content -->
    <main class="max-w-4xl mx-auto px-4 py-8 space-y-8">
      <!-- Header Section -->
      <section>
        <h1 class="font-raleway text-3xl font-bold text-gray-900 dark:text-light-text mb-4">
          iiNe Component Test Page
        </h1>
        <p class="text-gray-700 dark:text-gray-300">
          This page demonstrates iiNe components integrated with Tailwind CSS and dark mode support.
        </p>
      </section>

      <!-- Cards Section -->
      <section id="cards" class="space-y-4">
        <h2 class="font-raleway text-2xl font-bold text-gray-900 dark:text-light-text">
          Card Components
        </h2>
        <p class="text-gray-600 dark:text-gray-400 mb-4">
          IiCard provides consistent styling for grouped content.
        </p>

        <div class="grid gap-4 md:grid-cols-2">
          <IiCard>
            <h3 class="font-bold text-lg mb-2">Card 1: Default</h3>
            <p class="text-gray-700 dark:text-gray-300">
              This is a basic iiNe card. It provides consistent borders, spacing, and styling.
            </p>
          </IiCard>

          <IiCard>
            <h3 class="font-bold text-lg mb-2">Card 2: With Button</h3>
            <p class="text-gray-700 dark:text-gray-300 mb-4">
              Cards can contain interactive elements like buttons.
            </p>
            <IiButton class="w-full">Learn More</IiButton>
          </IiCard>

          <IiCard>
            <h3 class="font-bold text-lg mb-2 text-orange-primary">Card 3: Styled</h3>
            <p class="text-gray-700 dark:text-gray-300">
              Use Tailwind utilities to customize card content while maintaining iiNe structure.
            </p>
          </IiCard>

          <IiCard>
            <h3 class="font-bold text-lg mb-2">Card 4: Status</h3>
            <div class="space-y-2">
              <div class="flex justify-between items-center">
                <span class="text-gray-600 dark:text-gray-400">Status:</span>
                <span class="px-3 py-1 bg-green-100 dark:bg-green-900 text-green-700 dark:text-green-300 rounded text-sm">
                  Active
                </span>
              </div>
            </div>
          </IiCard>
        </div>
      </section>

      <!-- Buttons Section -->
      <section id="buttons" class="space-y-4">
        <h2 class="font-raleway text-2xl font-bold text-gray-900 dark:text-light-text">
          Button Components
        </h2>
        <p class="text-gray-600 dark:text-gray-400 mb-4">
          IiButton provides consistent button styling with Tailwind integration.
        </p>

        <IiCard>
          <div class="space-y-4">
            <div>
              <label class="block text-sm font-medium mb-2 text-gray-700 dark:text-gray-300">
                Button Variants
              </label>
              <div class="flex flex-wrap gap-3">
                <IiButton>Default Button</IiButton>
                <IiButton class="bg-orange-primary hover:bg-orange-primary/80">
                  Primary
                </IiButton>
                <IiButton class="bg-blue-link hover:bg-blue-link/80">
                  Secondary
                </IiButton>
                <IiButton disabled class="opacity-50 cursor-not-allowed">
                  Disabled
                </IiButton>
              </div>
            </div>

            <div>
              <label class="block text-sm font-medium mb-2 text-gray-700 dark:text-gray-300">
                Button Sizes
              </label>
              <div class="flex flex-wrap gap-2 items-center">
                <IiButton class="text-sm px-2 py-1">Small</IiButton>
                <IiButton>Medium</IiButton>
                <IiButton class="text-lg px-6 py-3">Large</IiButton>
              </div>
            </div>

            <div>
              <label class="block text-sm font-medium mb-2 text-gray-700 dark:text-gray-300">
                Button Widths
              </label>
              <div class="flex flex-col gap-2">
                <IiButton class="w-full">Full Width</IiButton>
                <IiButton class="w-1/2">Half Width</IiButton>
              </div>
            </div>
          </div>
        </IiCard>
      </section>

      <!-- Form Section -->
      <section id="form" class="space-y-4">
        <h2 class="font-raleway text-2xl font-bold text-gray-900 dark:text-light-text">
          Form Components (iiNe Input, Select)
        </h2>
        <p class="text-gray-600 dark:text-gray-400 mb-4">
          Test iiNe form components with v-model binding and Tailwind styling.
        </p>

        <IiCard>
          <form @submit.prevent="handleSubmit" class="space-y-4">
            <div>
              <label for="name" class="block text-sm font-medium mb-1 text-gray-700 dark:text-gray-300">
                Name
              </label>
              <IiInput
                id="name"
                v-model="name"
                type="text"
                name="name"
                placeholder="Enter your name"
                class="w-full"
              />
            </div>

            <div>
              <label for="email" class="block text-sm font-medium mb-1 text-gray-700 dark:text-gray-300">
                Email
              </label>
              <IiInput
                id="email"
                v-model="email"
                type="email"
                name="email"
                placeholder="Enter your email"
                class="w-full"
              />
            </div>

            <div>
              <label for="category" class="block text-sm font-medium mb-1 text-gray-700 dark:text-gray-300">
                Category
              </label>
              <IiSelect
                id="category"
                v-model="category"
                name="category"
                class="w-full"
              >
                <option value="vue">Vue.js</option>
                <option value="tailwind">Tailwind CSS</option>
                <option value="iine">iiNe Components</option>
                <option value="other">Other</option>
              </IiSelect>
            </div>

            <div>
              <label for="message" class="block text-sm font-medium mb-1 text-gray-700 dark:text-gray-300">
                Message
              </label>
              <textarea
                id="message"
                v-model="message"
                name="message"
                placeholder="Enter your message..."
                class="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100"
                rows="4"
              ></textarea>
            </div>

            <!-- Alert -->
            <div
              v-if="showAlert"
              class="p-4 bg-green-100 dark:bg-green-900 border border-green-300 dark:border-green-700 rounded text-green-700 dark:text-green-200"
            >
              ✓ Form submitted successfully! Check the data below.
            </div>

            <!-- Submitted Data Display -->
            <div
              v-if="submittedData"
              class="p-4 bg-blue-50 dark:bg-blue-900/30 border border-blue-200 dark:border-blue-700 rounded"
            >
              <h4 class="font-bold mb-2 text-gray-900 dark:text-gray-100">Last Submission:</h4>
              <dl class="space-y-1 text-sm">
                <div class="flex justify-between">
                  <dt class="text-gray-600 dark:text-gray-400">Name:</dt>
                  <dd class="font-mono text-gray-900 dark:text-gray-100">{{ submittedData.name }}</dd>
                </div>
                <div class="flex justify-between">
                  <dt class="text-gray-600 dark:text-gray-400">Email:</dt>
                  <dd class="font-mono text-gray-900 dark:text-gray-100">{{ submittedData.email }}</dd>
                </div>
                <div class="flex justify-between">
                  <dt class="text-gray-600 dark:text-gray-400">Category:</dt>
                  <dd class="font-mono text-gray-900 dark:text-gray-100">{{ submittedData.category }}</dd>
                </div>
              </dl>
            </div>

            <!-- Form Buttons -->
            <div class="flex gap-3">
              <IiButton type="submit" class="flex-1 bg-orange-primary hover:bg-orange-primary/80">
                Submit
              </IiButton>
              <IiButton type="button" @click="resetForm" class="flex-1">
                Reset
              </IiButton>
            </div>
          </form>
        </IiCard>
      </section>

      <!-- Dark Mode Test -->
      <section class="space-y-4">
        <h2 class="font-raleway text-2xl font-bold text-gray-900 dark:text-light-text">
          Dark Mode Support
        </h2>
        <p class="text-gray-600 dark:text-gray-400 mb-4">
          All components adapt automatically with the `.dark` class. Toggle the theme selector in the navigation.
        </p>

        <div class="grid gap-4 md:grid-cols-2">
          <IiCard>
            <div class="space-y-2">
              <h3 class="font-bold text-lg text-gray-900 dark:text-light-text">Light Mode</h3>
              <p class="text-gray-700">
                Default styling with light backgrounds and dark text.
              </p>
              <div class="flex gap-2">
                <IiButton class="text-sm">Action</IiButton>
                <IiButton class="text-sm bg-gray-200">Secondary</IiButton>
              </div>
            </div>
          </IiCard>

          <IiCard>
            <div class="space-y-2">
              <h3 class="font-bold text-lg text-gray-900 dark:text-light-text">Dark Mode</h3>
              <p class="text-gray-700 dark:text-gray-300">
                Components automatically adapt with dark backgrounds and light text.
              </p>
              <div class="flex gap-2">
                <IiButton class="text-sm">Action</IiButton>
                <IiButton class="text-sm dark:bg-gray-700">Secondary</IiButton>
              </div>
            </div>
          </IiCard>
        </div>
      </section>

      <!-- Footer -->
      <section class="border-t border-gray-200 dark:border-gray-700 pt-8 mt-12">
        <p class="text-sm text-gray-600 dark:text-gray-400">
          This test page demonstrates basic iiNe component functionality with Tailwind CSS and dark mode support.
          Ready for integration into production components.
        </p>
      </section>
    </main>
  </div>
</template>
