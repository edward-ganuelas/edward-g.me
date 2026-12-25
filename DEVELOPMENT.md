# Development Guide

This guide covers development setup, component usage, and extending the design system for edward-g.me.

## Setup

1. **Install Node version manager (nvm)** if not already installed
   ```bash
   curl -o- https://raw.githubusercontent.com/nvm-sh/nvm/v0.39.0/install.sh | bash
   ```

2. **Use correct Node version**
   ```bash
   nvm use
   # Uses version from .nvmrc (v26.14.0)
   ```

3. **Install dependencies**
   ```bash
   npm install
   ```

4. **Start development server**
   ```bash
   npm run dev
   # Starts at http://localhost:5173
   ```

## Tailwind CSS Utilities

### Layout

- **Grid:** `grid`, `grid-cols-1`, `grid-cols-8`, `gap-4`
- **Flex:** `flex`, `flex-wrap`, `gap-2`, `justify-center`, `items-center`
- **Spacing:** `p-4`, `m-6`, `mb-3`, `mt-2`, `px-4`, `py-2`
- **Display:** `block`, `inline-block`, `hidden`, `flex`, `grid`

### Responsive Classes

Tailwind uses mobile-first breakpoints:
- `sm:` - 375px and up (mobile)
- `md:` - 768px and up (tablet)
- `lg:` - 1024px and up (desktop)
- `xl:` - 1280px and up (large screens)

Example:
```vue
<div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
  <!-- 1 column on mobile, 2 on tablet, 3 on desktop -->
</div>
```

### Colors

Custom colors defined in `tailwind.config.js`:
- **Text:** `text-gray-900`, `text-blue-link`, `text-orange-primary`, `text-light-text`
- **Background:** `bg-white`, `bg-dark-bg`
- **Border:** `border-blue-link`, `border-[#20425B]` (dark mode override)

### Typography

- **Font sizes:** `text-sm`, `text-base`, `text-lg`, `text-xl`, `text-2xl`, `text-3xl`
- **Font weights:** `font-light`, `font-normal`, `font-bold`
- **Font families:** `font-questrial` (body), `font-raleway` (headings)

### Dark Mode

Dark mode uses class strategy (`.dark` on HTML root):

```vue
<div class="bg-white dark:bg-dark-bg text-gray-900 dark:text-light-text">
  <!-- Light mode: white bg, dark text -->
  <!-- Dark mode: dark-bg, light text -->
</div>
```

Dark mode toggle is controlled by ThemeSelector component and persisted in localStorage.

## iiNe Component Usage

### IiCard

Wrapper for card-based content:
```vue
<IiCard class="bg-white dark:bg-dark-bg border border-blue-link p-4">
  <h2>Card Title</h2>
  <p>Card content</p>
</IiCard>
```

### IiButton

Styled button component:
```vue
<IiButton class="px-4 py-2 rounded" @click="handleClick">
  Click me
</IiButton>
```

### IiHeader

Page header component:
```vue
<IiHeader class="bg-blue-link dark:bg-blue-link p-4">
  <h1>Page Title</h1>
</IiHeader>
```

### IiNav

Navigation component with responsive drawer:
```vue
<IiNav class="bg-orange-primary dark:bg-orange-primary">
  <IiNavItem v-for="item in navItems" :key="item.id">
    <router-link :to="item.path">{{ item.label }}</router-link>
  </IiNavItem>
</IiNav>
```

## Page Structure Pattern

Most pages follow this layout pattern:

```vue
<template>
  <div class="container mx-auto max-w-6xl px-4 py-8">
    <!-- Content grid with responsive layout -->
    <div class="grid grid-cols-1 md:grid-cols-8 gap-4">
      <!-- Center content in md:col-span-6 md:col-start-2 -->
      <div class="col-span-full md:col-span-6 md:col-start-2">
        <IiCard class="bg-white dark:bg-dark-bg border border-blue-link p-4">
          <!-- Content here -->
        </IiCard>
      </div>
    </div>
  </div>
</template>
```

**Grid breakdown:**
- 8-column layout for tablet/desktop
- Center content: columns 2-7 (6 columns wide)
- Full width on mobile: `col-span-full`
- Offset on larger screens: `md:col-start-2`

## Component API Patterns

### Reactive State

Use Vue 3 Composition API with `ref` for reactive state:

```vue
<script setup>
import { ref, computed } from 'vue';

const toggle = ref('bnw');
const items = ref([]);

const filteredItems = computed(() => {
  return items.value.filter(item => item.active);
});

function handleToggle(value) {
  toggle.value = value;
}
</script>
```

### Fetching Data

Use Directus SDK for API calls:

```vue
<script setup>
import client from '@/directus';
import { ref, onBeforeMount } from 'vue';

const posts = ref([]);

async function getPosts() {
  const response = await client.getItems('blog');
  posts.value = response.data;
}

onBeforeMount(() => {
  getPosts();
});
</script>
```

### Composables

Reusable logic in `src/composables/`:

```vue
<script setup>
import { useBlog } from '@/composables/useBlog';

const { blogPosts, getPosts } = useBlog();
</script>
```

## Dark Mode Implementation

1. **App initialization:** ThemeSelector watches HTML `.dark` class
2. **Store:** `useApplicationStore` tracks `isDarkTheme` state
3. **localStorage:** Preference persists via `initDarkMode()`
4. **Template:** Use `dark:` prefix for dark mode styles

```vue
<div class="text-gray-900 dark:text-light-text">
  <!-- Automatically switches when .dark class changes -->
</div>
```

## Extending the Design System

### Adding New Colors

1. Update `tailwind.config.js`:
```javascript
colors: {
  'my-color': '#hexcode',
}
```

2. Use in templates:
```vue
<div class="text-my-color dark:text-my-color-dark">
```

### Adding New Components

1. Create component in `src/components/`
2. Import iiNe base components as needed
3. Use Tailwind for styling
4. Ensure dark mode support with `dark:` prefix
5. Responsive layout via grid/flex classes

### CSS Customization

Minimal custom CSS - prefer Tailwind utilities:
- Animations: use `:global(.dark)` selector wrapper for dark mode overrides
- Shadows: use `shadow` class (defined in App.vue)
- Transitions: use Tailwind transition utilities

## Linting

```bash
npm run lint
# Runs ESLint with @vue/eslint-plugin-vue
```

## Production Build

```bash
npm run build
# Generates optimized files in dist/

npm run serve
# Preview production build
```

## Performance Optimization

- **CSS tree-shaking:** Tailwind only includes used utilities
- **Code splitting:** Vite automatically splits lazy-loaded routes
- **Bundle size:** Monitor with build output
- **Dark mode:** No additional CSS for dark theme (uses CSS variables)

## Common Development Tasks

### Add a new page

1. Create `.vue` file in `src/views/`
2. Add route in router configuration
3. Use grid layout pattern from existing pages
4. Import iiNe components as needed
5. Add Tailwind utility classes

### Update styling

1. Use Tailwind utilities in template
2. Avoid custom CSS when possible
3. For dark mode: use `dark:` prefix
4. Test responsive breakpoints with dev tools

### Add a new component

1. Create `.vue` file in `src/components/`
2. Build with iiNe components and Tailwind
3. Use Composition API (`<script setup>`)
4. Export as named export
5. Import in pages/components that use it

## Troubleshooting

**Dev server not starting:**
- Verify Node version: `node --version`
- Clear `node_modules`: `rm -rf node_modules && npm install`
- Check port 5173 is available

**Styles not updating:**
- Save file to trigger hot reload
- Check browser dev tools for CSS issues
- Verify Tailwind class syntax

**Dark mode not working:**
- Check HTML root has `.dark` class
- Verify ThemeSelector is mounted
- Check localStorage for theme preference

**Build errors:**
- Run `npm install` to ensure dependencies
- Check for TypeScript/Vue syntax errors
- Review build output for specific errors
