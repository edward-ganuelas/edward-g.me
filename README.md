# edward-g.me

> Source code for my website edward-g.me

Built on **Vue 3**, **Tailwind CSS**, and **iiNe Component Library**

## Stack

- **Frontend Framework:** Vue 3 with Composition API
- **Build Tool:** Vite 6.x
- **Styling:** Tailwind CSS 4.x with custom design tokens
- **Components:** iiNe Vue 3 component library (@eightrayedsun/iine)
- **State Management:** Pinia
- **Routing:** Vue Router 4.x
- **i18n:** vue-i18n

## Requirements

- **Node.js:** 26.x LTS or higher
- **npm:** 11.x or higher (uses nvm for version management)

## Build Setup

``` bash
# use correct Node version (from .nvmrc)
nvm use

# install dependencies
npm install

# serve with hot reload at localhost:5173
npm run dev

# build for production with minification
npm run build

# preview production build
npm run serve

# lint code
npm run lint
```

## Project Structure

```
src/
├── components/          # Vue components (layout, blog, etc.)
├── views/              # Page/view components
├── composables/        # Vue composables (useBlog, useFacts, etc.)
├── store/              # Pinia store (useApplicationStore)
├── styles/             # Global styles (globals.css, variables.scss)
├── App.vue             # Root component
└── main.js             # Entry point
```

## Design System & Tailwind Configuration

- **Config:** `tailwind.config.js`
- **Custom Colors:** orange-primary (#ff9900), blue-link (#0066ff), dark-bg (#010617), light-text (#e6e4e4)
- **Typography:** Questrial (body), Raleway (headings)
- **Dark Mode:** Class-based (`.dark` on HTML root), controlled via ThemeSelector component
- **Responsive Breakpoints:** sm (375px), md (768px), lg (1024px), xl (1280px)

## Component Library: iiNe

The project uses the iiNe component library for consistent, accessible UI components:

- `IiHeader` - Page header component
- `IiNav` - Navigation component with responsive drawer
- `IiCard` - Card container for content
- `IiButton` - Styled button component
- `IiInput`, `IiSelect`, `IiCheckbox`, `IiRadio` - Form elements
- `IiAlert`, `IiBadge`, `IiDialog`, `IiTabs`, `IiTooltip` - Additional components

## Tailwind CSS Usage

All styling uses Tailwind CSS utility classes:
- Layout: `grid`, `flex`, `gap-*`, `p-*`, `m-*`
- Responsive: `md:`, `lg:`, `xl:` prefixes
- Dark mode: `dark:` prefix for dark theme support
- Colors: Custom color classes (text-blue-link, bg-orange-primary, etc.)
- Text: `text-*` for sizing, `font-*` for weights

## Dark Mode

Dark mode is implemented via:
1. `.dark` class on HTML root element
2. Tailwind `dark:` utilities in components
3. ThemeSelector component for toggling
4. localStorage persistence via `useApplicationStore`

## Performance

- **CSS Bundle:** 30.33 kB (gzip: 6.83 kB) - 73% reduction from Bootstrap
- **JS Bundle:** 424.27 kB (gzip: 145.08 kB)
- **Build Time:** ~917ms

## Development Notes

- Uses Vue 3 Composition API with `<script setup>` syntax
- All components migrated from Bootstrap to Tailwind CSS
- Responsive design with mobile-first approach
- Accessibility considerations for color contrast and keyboard navigation


