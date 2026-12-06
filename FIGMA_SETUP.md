# Figma Design System Setup Guide

## Project & File Details

- **Project Name**: edward-g.me Design System
- **File Name**: Design System v1
- **Link**: Will be created in your Figma account

## Pages & Frames to Create

### 1. Design Tokens Page
Document the design system foundation:
- **Colors**: orange-primary (#ff9900), blue-link (#0066ff), dark-bg (#010617), light-text (#e6e4e4)
- **Typography**: Questrial (body), Raleway (headings) with sizes
- **Spacing Scale**: 4px, 8px, 12px, 16px, 24px, 32px, 48px
- **Responsive Breakpoints**: 375px (mobile), 768px (tablet), 1024px+ (desktop)

### 2. Components Page
iiNe Component Library Specifications:
- **Button**: variants (primary, secondary, danger), states (default, hover, active, disabled, dark)
- **Card**: default, with header, with footer, elevated, dark variants
- **Input/Form**: text input, select, textarea, states (focus, error, filled)
- **Header**: logo area, navigation, theme toggle integration
- **Navigation Menu**: links, active states, responsive collapse
- **Additional**: Badge, Spinner, Divider, Chip/Tag

### 3. Home Page (Responsive)
- **Mobile (375px)**: Layout with hero, featured content, sections stacked
- **Tablet (768px)**: 2-column layout, expanded navigation
- **Desktop (1024px+)**: Full 3-column layout, expanded features

### 4. About Page (with Sub-pages)
- **Main About**: About introduction, sections
- **Bio.vue**: Biography section
- **Facts.vue**: Facts/stats display
- **AboutSite.vue**: Site information
- Each at 375px, 768px, 1024px breakpoints

### 5. Music Page
Music content display (responsive)
- Track listings or music-related content
- Responsive layout at key breakpoints

### 6. Photography Page  
Photo gallery layout (responsive)
- Image grid layouts
- Photo card styling
- Responsive adaptations

### 7. Gaming Page
Gaming content display (responsive)
- Content sections
- Interactive elements

### 8. Blog Components
Blog-specific UI:
- **BlogPost**: Article card layout
- **BlogFilters**: Filter/search component
- **BlogWidget**: Related posts widget
- **BlogPosts**: List view, grid view variants

### 9. Dark Mode Variants
Dark theme versions of key pages:
- Home Page (dark)
- About Page (dark)
- Blog/Content sections (dark)
- Color scheme: dark-bg (#010617), light-text (#e6e4e4), adjusted accents

## Color Reference for Figma

| Token Name | Light Mode | Dark Mode | Tailwind Class |
|------------|-----------|-----------|-----------------|
| Primary Orange | #ff9900 | #ff9900 | text-orange-primary |
| Link Blue | #0066ff | #0066ff | text-blue-link |
| Dark BG | #f5f5f5 | #010617 | bg-dark-bg |
| Light Text | #212529 | #e6e4e4 | text-light-text |
| Card BG Light | #D3D3D3 | #1a1a1a | bg-card |
| Button Grey | #C0C0C0 | #333333 | bg-button-grey |

## Next Steps After File Creation

1. ✅ Create the Figma file
2. ✅ Create all pages listed above
3. ✅ Add design tokens documentation
4. ✅ Create component specs with variants
5. ✅ Create page mockups at all breakpoints
6. ✅ Create dark mode variants
7. ✅ Add handoff documentation (spacing, Tailwind mappings, responsive rules)
8. → Ready for implementation in code

## Notes

- Use Figma's native components feature if available
- Create frames for each responsive variant
- Add color styles for all design tokens
- Include annotations for developers (responsive breakpoint rules, component API, etc.)
