# Component Mapping: Custom Components → iiNe Equivalents

This document maps existing custom Vue components to their iiNe equivalents, documenting migration paths and required changes.

## Summary Table

| Custom Component | iiNe Equivalent | Migration Path | Priority |
|---|---|---|---|
| **Header.vue** | `IiHeader` + custom content | Wrap content in IiHeader; add navigation slot | High |
| **MainNav.vue** | `IiNav` + `IiNavItem` | Use IiNav for drawer + inline nav; add hamburger drawer | High |
| **ThemeSelector.vue** | `IiButton` | Use IiButton for toggle trigger; keep store logic | High |
| **BlogWidget.vue** | `IiCard` + custom content | Wrap blog entries in IiCard | Medium |
| **DevelopmentNews.vue** | `IiCard` + custom content | Wrap news items in IiCard | Medium |
| **ImageGrid.vue** | `IiCard` (optional) | Use Tailwind grid utilities; cards are optional | Medium |
| **blog/BlogPost.vue** | `IiCard` + content | Wrap post in IiCard for structure | High |
| **blog/BlogFilters.vue** | `IiSelect`, `IiButton` | Use iiNe form components for filtering | Medium |
| **blog/BlogPosts.vue** | `IiCard` list | Use IiCard for each post in list | Medium |
| **blog/Author.vue** | None (structural) | Keep as-is or wrap content in IiCard | Low |
| **Spinner.vue** | Custom Tailwind utilities | No iiNe equivalent; use CSS animation with Tailwind | Low |
| **TagLine.vue** | None (pure text/styling) | Migrate to Tailwind utilities; no component needed | Low |
| **HelloWorld.vue** | Demo only | Remove before production | N/A |

## iiNe Component Library Overview

iiNe provides the following components (Vue 3, Tailwind-styled):

### Layout & Structure
- **`IiHeader`**: Page-level header with native `<header>` semantics. Accepts general content and optional navigation slot.
- **`IiFooter`**: Page-level footer with native `<footer>` semantics. Content-only slot.
- **`IiNav`**: Navigation with drawer + inline modes. Responsive: drawer on mobile, inline at 1024px+. Includes brand slot.
- **`IiNavItem`**: Individual nav item. Supports RouterLink via link slot for SPA routing.

### Content & Cards
- **`IiCard`**: Styled container for grouped content. Transparent background by default.
- **`IiParagraph`**: Text container with consistent spacing.
- **`IiHeaders`**: Heading levels (h1-h6) with consistent sizing and styling.

### Form Components
- **`IiInput`**: Text input field. Supports v-model, name, id, placeholder.
- **`IiTextarea`**: Multi-line text input.
- **`IiSelect`**: Dropdown select. Supports v-model and option lists.
- **`IiCheckbox`**: Checkbox input.
- **`IiRadio`**: Radio button input.
- **`IiButton`**: Styled button. Supports @click, v-on handlers, slot content.

### Feedback & Indicators
- **`IiBadge`**: Small label for tags, status, or counts.
- **`IiAlert`**: Alert/warning/info boxes with borders and styling.
- **`IiTooltip`**: Tooltip overlays with positioning and content.
- **`IiTabs`**: Tab navigation and panels. Includes IiTab child components.
- **`IiDialog`**: Modal dialog with backdrop and content.
- **`IiList`**: Semantic list styling.

---

## Detailed Migration Paths

### 1. Layout Components (Phase 5)

#### **Header.vue → `IiHeader`**
**Current**: Custom header with logo, links, and styling.  
**Migration**:
- Replace wrapper div with `<IiHeader>`
- Move logo/brand to default slot
- Move navigation to `#navigation` slot using `IiNav`
- Replace Bootstrap classes with Tailwind utilities
- Add `dark:` utilities for dark theme

**Example**:
```vue
<template>
  <IiHeader>
    <a href="/" class="font-raleway font-bold text-lg">edward-g.me</a>
    <template #navigation>
      <IiNav id="main-nav" label="Main navigation">
        <IiNavItem href="/">Home</IiNavItem>
        <IiNavItem href="/about">About</IiNavItem>
        <!-- more items -->
      </IiNav>
    </template>
  </IiHeader>
</template>
```

**Breaking Changes**: None; layout structure is preserved.  
**Testing**: Verify header displays correctly on mobile (drawer) and desktop (inline nav).

---

#### **MainNav.vue → `IiNav` + `IiNavItem`**
**Current**: Custom navigation with optional drawer.  
**Migration**:
- Use `IiNav` component (handles drawer + inline responsiveness automatically)
- Replace each nav link with `IiNavItem`
- Use RouterLink via `#link` slot for Vue Router integration
- Replace Bootstrap classes
- Add `dark:` utilities

**Example**:
```vue
<script setup>
import { IiNav, IiNavItem } from '@eightrayedsun/iine'
</script>

<template>
  <IiNav id="main-navigation" label="Main navigation">
    <template #brand><strong>edward-g.me</strong></template>
    <IiNavItem>
      <template #link="{ attrs }">
        <RouterLink to="/" v-bind="attrs">Home</RouterLink>
      </template>
    </IiNavItem>
    <!-- more items -->
  </IiNav>
</template>
```

**Breaking Changes**: None; drawer behavior already exists.  
**Testing**: Verify drawer opens/closes on mobile, inline nav on desktop.

---

#### **ThemeSelector.vue → `IiButton` trigger + store logic**
**Current**: Custom button that toggles dark theme.  
**Migration**:
- Replace button styling with `IiButton`
- Keep store logic and class-toggling mechanism intact
- Ensure toggle adds/removes `.dark` class on HTML root
- Persist preference to localStorage

**Example**:
```vue
<script setup>
import { IiButton } from '@eightrayedsun/iine'
import { useApplicationStore } from '@/store/useApplicationStore'

const store = useApplicationStore()

function toggleTheme() {
  store.isDarkTheme = !store.isDarkTheme
  const root = document.documentElement
  if (store.isDarkTheme) {
    root.classList.add('dark')
  } else {
    root.classList.remove('dark')
  }
  localStorage.setItem('theme', store.isDarkTheme ? 'dark' : 'light')
}
</script>

<template>
  <IiButton @click="toggleTheme">
    {{ store.isDarkTheme ? '☀️ Light' : '🌙 Dark' }}
  </IiButton>
</template>
```

**Breaking Changes**: None; behavior is identical.  
**Testing**: Toggle works; preference persists on reload.

---

### 2. Content Components (Phase 6)

#### **BlogWidget.vue → `IiCard` wrapper**
**Current**: Card-like container for blog entries.  
**Migration**:
- Use `IiCard` for outer container
- Keep inner blog post content as-is
- Replace Bootstrap classes with Tailwind
- Add `dark:` utilities for text/background

**Example**:
```vue
<script setup>
import { IiCard } from '@eightrayedsun/iine'
</script>

<template>
  <div class="blog-widget">
    <IiCard v-for="post in posts" :key="post.id" class="mb-4">
      <h3 class="font-raleway text-lg font-bold">{{ post.title }}</h3>
      <p class="text-sm text-gray-600 dark:text-gray-400">{{ post.date }}</p>
      <p class="mt-2">{{ post.excerpt }}</p>
      <a :href="`/blog/${post.slug}`" class="text-blue-link hover:underline">Read more →</a>
    </IiCard>
  </div>
</template>
```

**Breaking Changes**: None; styling updates only.  
**Testing**: Cards display correctly; spacing and contrast in dark mode.

---

#### **DevelopmentNews.vue → `IiCard` wrapper**
**Current**: Card-like container for news items.  
**Migration**: Same pattern as BlogWidget.vue.

---

#### **ImageGrid.vue → Tailwind grid + optional `IiCard`**
**Current**: Grid of images with custom styling.  
**Migration**:
- Use Tailwind grid utilities (not iiNe)
- Remove Bootstrap grid classes
- Use `grid`, `grid-cols-{n}`, `md:grid-cols-{n}`, `lg:grid-cols-{n}` classes
- Add Tailwind spacing/sizing utilities
- Optional: wrap each image in `IiCard` for borders/styling

**Example**:
```vue
<template>
  <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
    <img 
      v-for="image in images" 
      :key="image.id"
      :src="image.src"
      :alt="image.alt"
      class="w-full h-auto rounded"
    />
  </div>
</template>
```

**Breaking Changes**: None; layout structure is similar.  
**Testing**: Grid responsive at key breakpoints (sm, md, lg).

---

#### **blog/BlogPost.vue → `IiCard` wrapper + content**
**Current**: Individual blog post display.  
**Migration**:
- Wrap post content in `IiCard`
- Replace Bootstrap classes with Tailwind
- Use iiNe text components if appropriate (`IiHeaders`, `IiParagraph`)

**Example**:
```vue
<script setup>
import { IiCard, IiHeaders } from '@eightrayedsun/iine'
</script>

<template>
  <IiCard>
    <IiHeaders level="1">{{ post.title }}</IiHeaders>
    <p class="text-sm text-gray-600 dark:text-gray-400">{{ post.date }}</p>
    <div v-html="post.content" class="prose dark:prose-invert"></div>
  </IiCard>
</template>
```

**Breaking Changes**: None; content structure preserved.  
**Testing**: Post renders; typography and contrast in both themes.

---

#### **blog/BlogFilters.vue → `IiSelect`, `IiButton`**
**Current**: Filter controls (category, tag, sort).  
**Migration**:
- Replace select/dropdown with `IiSelect`
- Replace filter buttons with `IiButton`
- Use v-model for reactive filtering
- Replace Bootstrap classes

**Example**:
```vue
<script setup>
import { IiSelect, IiButton } from '@eightrayedsun/iine'
import { ref } from 'vue'

const selectedCategory = ref('')
const selectedTag = ref('')

function clearFilters() {
  selectedCategory.value = ''
  selectedTag.value = ''
}
</script>

<template>
  <div class="flex gap-4">
    <IiSelect v-model="selectedCategory" name="category">
      <option value="">All Categories</option>
      <option value="dev">Development</option>
      <option value="photo">Photography</option>
    </IiSelect>
    <IiSelect v-model="selectedTag" name="tag">
      <option value="">All Tags</option>
      <option value="vue">Vue</option>
      <option value="tailwind">Tailwind</option>
    </IiSelect>
    <IiButton @click="clearFilters">Clear Filters</IiButton>
  </div>
</template>
```

**Breaking Changes**: None; filtering logic unchanged.  
**Testing**: Filters update correctly; sorting works.

---

#### **blog/BlogPosts.vue → `IiCard` list**
**Current**: List of blog posts.  
**Migration**:
- Render each post in `IiCard`
- Use Tailwind utilities for spacing and layout
- Keep list logic intact

**Example**:
```vue
<script setup>
import { IiCard } from '@eightrayedsun/iine'
</script>

<template>
  <div class="space-y-4">
    <IiCard v-for="post in posts" :key="post.id">
      <h3 class="font-bold">{{ post.title }}</h3>
      <p>{{ post.excerpt }}</p>
    </IiCard>
  </div>
</template>
```

**Breaking Changes**: None.  
**Testing**: Posts display; list scrolls/paginates correctly.

---

#### **blog/Author.vue → Optional `IiCard` wrapper**
**Current**: Author info (bio, avatar).  
**Migration**:
- Wrap in `IiCard` for consistent styling (optional)
- Replace Bootstrap classes with Tailwind
- Add `dark:` utilities

**Breaking Changes**: None.  
**Testing**: Author info displays correctly.

---

### 3. Utility Components (Phase 5)

#### **Spinner.vue → Tailwind CSS animation**
**Current**: Loading spinner with custom animation.  
**Migration**:
- Use Tailwind animation utilities or custom CSS
- No iiNe equivalent exists
- Example using Tailwind's animate-spin:

```vue
<template>
  <div class="flex justify-center">
    <div class="w-8 h-8 border-4 border-orange-primary border-t-transparent rounded-full animate-spin"></div>
  </div>
</template>
```

**Breaking Changes**: None; styling only.  
**Testing**: Spinner animates; visibility in dark mode.

---

#### **TagLine.vue → Tailwind utilities**
**Current**: Text styling for tagline.  
**Migration**:
- Replace SCSS variables with Tailwind classes
- No component wrapper needed
- Use Tailwind text utilities

**Example**:
```vue
<template>
  <p class="text-lg font-raleway text-orange-primary dark:text-blue-link">
    <slot />
  </p>
</template>
```

**Breaking Changes**: None.  
**Testing**: Text displays correctly in both themes.

---

## Migration Order & Dependencies

**Phase 5**: Layout & Utility Components
1. ThemeSelector.vue (enables dark mode testing)
2. Header.vue + MainNav.vue (site navigation/structure)
3. Spinner.vue + TagLine.vue (simple utilities)

**Phase 6**: Content Components
1. BlogWidget.vue (frequently used)
2. DevelopmentNews.vue (similar pattern)
3. ImageGrid.vue (layout)
4. BlogPost.vue + BlogPosts.vue (blog core)
5. BlogFilters.vue (depends on blog components)
6. Author.vue (last, non-critical)

## Testing Checklist

After mapping each component:
- [ ] Component renders without errors
- [ ] Props/slots work as expected
- [ ] Styling matches existing appearance (or improves)
- [ ] Responsive breakpoints work (sm, md, lg)
- [ ] Dark mode displays correctly
- [ ] Accessibility preserved (keyboard nav, screen reader)
- [ ] No console warnings/errors

## Notes

- iiNe components use `revert-layer` for many properties, allowing custom styling without specificity issues
- Dark mode is automatic via Tailwind's `dark:` prefix
- Drawer behavior in IiNav is automatic; no manual JS needed
- Form components (IiInput, IiSelect, etc.) support v-model
- Always use the `#link` slot in IiNavItem for Vue Router links to maintain SPA routing
