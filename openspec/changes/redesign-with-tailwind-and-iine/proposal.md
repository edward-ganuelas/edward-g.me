# Proposal: Redesign with Tailwind CSS & iiNe Component Library

## Why

The edward-g.me website currently uses Bootstrap 5 for styling and custom SCSS, which creates maintenance overhead and limits design flexibility. Migrating to Tailwind CSS with the iiNe component library (a Vue 3 Tailwind-based component system already published at @eightrayedsun/iine v1.0.0-beta.1) will provide:

1. **Modern component architecture**: Replace custom components with pre-built iiNe components, reducing duplication and improving consistency
2. **Design system alignment**: Tailwind CSS enables utility-first styling that aligns with current primary colors (#ff9900 orange accent, #0066ff blue link, dark theme support)
3. **Enhanced UI/UX**: Full layout redesign with improved visual hierarchy, responsive design, and design system documentation via Figma

## What Changes

- **Remove Bootstrap 5 dependency** from package.json and all imports, replacing utility classes with Tailwind equivalents
- **Add Tailwind CSS** to the project build pipeline with post-CSS configuration
- **Install iiNe component library** (@eightrayedsun/iine@1.0.0-beta.1) and integrate its pre-built Vue 3 components
- **Redesign all pages and components** using iiNe components and Tailwind CSS:
  - Layout components (Header, MainNav, sidebars)
  - Card and content components (BlogWidget, BlogPost, ImageGrid, etc.)
  - Utility components (ThemeSelector, Spinner, TagLine, etc.)
  - View pages (Home, Music, Photography, About, Gaming)
- **Preserve dark theme toggle** with enhanced Tailwind dark mode support
- **Maintain current color scheme**: Primary orange (#ff9900), link blue (#0066ff), dark background (#010617), light text (#e6e4e4)
- **Create Figma design files** documenting the new visual design, component usage, and design tokens before implementation begins

## Capabilities

### New Capabilities

- `ui/tailwind-integration`: Tailwind CSS integration into the Vite build pipeline with custom theme configuration, dark mode support, and color token alignment with current design
- `ui/iine-components`: Integration and usage of iiNe Vue 3 component library as the primary component system for all UI elements
- `design/figma-system`: Comprehensive Figma design files documenting the redesigned layout, visual hierarchy, component specifications, and design tokens for reference during implementation
- `ui/dark-mode`: Enhanced dark mode implementation using Tailwind's native dark mode utilities, extending current theme toggle functionality

### Modified Capabilities

- `node-26-compatibility`: Existing Node 26 compatibility requirements remain valid; Tailwind/iiNe integration must maintain Node 26+ support

## Impact

**Dependencies**: 
- Add: `tailwindcss`, `postcss`, `autoprefixer`, `@eightrayedsun/iine@1.0.0-beta.1`
- Remove: `bootstrap@5.3.3` and all bootstrap SCSS imports
- Modify: Vite config to include Tailwind CSS post-processing

**Code**:
- All Vue components (src/components/*, src/views/*) need class attribute updates and component substitutions
- Remove src/styles/variables.scss SCSS variables, migrate to Tailwind config
- Update global styles in App.vue and component-level styles

**Breaking Changes**:
- **BREAKING**: Bootstrap utility classes (e.g., `.col-*`, `.btn-*`, `.card`) no longer available; components must use Tailwind classes
- **BREAKING**: Custom component markup may change to match iiNe component API

**Design Deliverable**: 
- Figma files created with design system documentation, mockups for all pages, and component usage guide
- Design files serve as source of truth for visual design before implementation
