# Design

## Context

The edward-g.me website is a Vue 3 SPA built with Vite, currently using Bootstrap 5 for styling and custom SCSS variables for theming. The site includes multiple content pages (Home, About, Music, Photography, Gaming) with blog functionality, image galleries, and a dark theme toggle. The current architecture uses:

- **Framework**: Vue 3 with Vite
- **Build**: Vite with Vue plugin
- **Styling**: Bootstrap 5 CSS framework + custom SCSS
- **Theming**: Custom SCSS variables (`$orange: #ff9900`, `$buttonGrey`, etc.) with `.dark-theme` class toggling
- **State Management**: Pinia store (useApplicationStore) for theme state
- **Components**: Custom Vue components (Header, MainNav, BlogWidget, etc.)

The project structure is modular but lacks a cohesive component system. Bootstrap provides styling and layout, but custom SCSS must be maintained separately.

## Goals / Non-Goals

**Goals:**

- Replace Bootstrap 5 with Tailwind CSS for utility-first styling and smaller bundle size
- Integrate iiNe Vue 3 component library as the primary UI component system
- Enhance dark mode implementation using Tailwind's native dark mode strategy
- Create a Figma design system documenting the visual design before implementation
- Maintain or improve performance, accessibility, and responsive design
- Preserve all existing functionality and user-facing features
- Keep color scheme consistent with existing primary colors (orange #ff9900, blue #0066ff)

**Non-Goals:**

- Change the site's information architecture or page structure
- Modify content (copy, images, data) or functionality
- Migrate from Vue 3 or Vite
- Implement new features beyond the design system improvements
- Change the state management approach (keep Pinia/store as-is)

## Decisions

### Decision 1: Tailwind CSS over CSS-in-JS or component-scoped styles

**Choice**: Use Tailwind CSS with PostCSS configuration in Vite.

**Rationale**:
- Tailwind provides a consistent utility-first approach that scales well
- Smaller CSS footprint than Bootstrap with aggressive tree-shaking
- Native dark mode support via `dark:` prefix aligns with existing toggle implementation
- Tailwind configuration can replicate the custom color scheme without duplicating SCSS variables
- Strong ecosystem and community tooling for Vue 3
- Easy integration with existing Vite setup via postcss plugin

**Alternatives Considered**:
- **UnoCSS**: Atomic CSS with smaller runtime, but Tailwind's ecosystem is larger and more stable for production
- **CSS Modules**: Scoped styles per component, but adds complexity and doesn't provide a cohesive design system
- **Keep Bootstrap + custom SCSS**: Avoids migration but doesn't achieve the design system goal

### Decision 2: iiNe as primary component library

**Choice**: Replace custom components and Bootstrap components with iiNe components.

**Rationale**:
- iiNe is already published (@eightrayedsun/iine v1.0.0-beta.1) and uses Tailwind CSS
- Pre-built components reduce maintenance overhead for buttons, cards, navigation, forms, etc.
- Ensures consistency across the entire site
- Tailwind styling means no additional CSS frameworks or theme systems
- Beta status is acceptable since you control the library and can iterate alongside the main site

**Alternatives Considered**:
- **Custom Tailwind components**: Write all components from scratch, but reinvents work already done in iiNe
- **Mix Bootstrap + iiNe**: Creates duplication and style conflicts
- **Headless UI + custom styling**: More work, less benefit for a single-site project

### Decision 3: Figma design system as requirement before implementation

**Choice**: Create Figma mockups and design tokens FIRST, then implement.

**Rationale**:
- Design-first approach clarifies visual direction before engineering effort
- Figma serves as specification for developers, reducing back-and-forth
- Design tokens in Figma map to Tailwind config (colors, spacing, breakpoints)
- Mockups at key breakpoints (mobile, tablet, desktop) guide responsive implementation
- Dark mode mockups ensure visual consistency in both themes
- Figma handoff documentation accelerates development

**Alternatives Considered**:
- **Implement first, then document**: Faster initial build, but higher risk of design inconsistency
- **Skip design documentation**: Assumes the team can hold all design decisions in memory

### Decision 4: Class-based dark mode strategy

**Choice**: Use Tailwind's `class` strategy (`.dark` class on root element) instead of `prefers-color-scheme`.

**Rationale**:
- Existing ThemeSelector.vue component already implements a toggle, mapping to `isDarkTheme` store value
- Class strategy allows manual override of system preference via toggle
- Easier to persist user preference to localStorage
- Consistent with current implementation pattern
- `dark:` prefix utilities are clearer and more explicit in templates

**Alternatives Considered**:
- **prefers-color-scheme only**: Respects system preference but removes user control
- **Media query + class**: More complex configuration, less benefit

### Decision 5: Bootstrap removal strategy

**Choice**: Complete removal of Bootstrap 5; don't mix frameworks.

**Rationale**:
- Mixing Tailwind and Bootstrap creates CSS conflicts and larger bundle
- Complete removal ensures no accidental Bootstrap class dependencies
- Cleaner codebase and mental model
- Tests verify all Bootstrap classes are removed
- Phased component migration (one page/component at a time) allows incremental replacement

**Alternatives Considered**:
- **Gradual Bootstrap removal**: Leave Bootstrap in and migrate component-by-component, but risks CSS conflicts during transition
- **Keep Bootstrap, add Tailwind**: Larger bundle, conflicting class names, harder to maintain

### Decision 6: Figma MCP for design file generation

**Choice**: Use the Figma MCP you've installed to create Figma files programmatically or via API.

**Rationale**:
- Figma MCP enables scripted file creation and organization
- Reduces manual setup time
- Design tokens can be organized systematically
- Maintains consistency across files and pages

**Alternatives Considered**:
- **Manual Figma file creation**: Slower, more error-prone
- **Figma templates**: Requires pre-made templates or manual setup per file

## Risks / Trade-offs

**Risk 1: iiNe Beta Version**
- **Issue**: iiNe is v1.0.0-beta.1; breaking changes possible in future releases
- **Mitigation**: Pin the version in package.json; document breaking changes during updates. Plan regular updates as beta stabilizes. You control the library so can release patches for compatibility if needed.

**Risk 2: Component API Mismatch**
- **Issue**: iiNe component APIs may not perfectly match existing custom component usage; refactoring required
- **Mitigation**: Create a component mapping document in Figma as part of design. Test component swaps in isolated components first before full page migration. Build a small set of wrapper components if needed to adapt iiNe APIs to your patterns.

**Risk 3: Dark Mode CSS Conflicts**
- **Issue**: Tailwind's `dark:` prefix may conflict with custom CSS or existing dark theme utilities
- **Mitigation**: Complete migration away from SCSS `$variables` and custom `.dark` selectors; use only Tailwind's dark utilities. Test both light and dark themes thoroughly.

**Risk 4: Figma Design Drift**
- **Issue**: Design in Figma and implementation diverge during development
- **Mitigation**: Link Figma component specs to implementation PRs; use Figma as checklist during code review. Keep design system documentation updated as implementations reveal gaps.

**Risk 5: Responsive Design Complexity**
- **Issue**: Three breakpoints (mobile, tablet, desktop) add testing burden; responsive logic in Tailwind may need custom breakpoints beyond defaults
- **Mitigation**: Define breakpoints in Tailwind config upfront to match Figma mockup breakpoints. Automate responsive testing; use browser dev tools to verify at key breakpoints.

**Risk 6: Performance Impact**
- **Issue**: Adding iiNe and Tailwind may increase bundle size if not properly optimized; Tailwind tree-shaking depends on correct content configuration
- **Mitigation**: Configure Tailwind's content array to scan only src files; test build size after migration. Remove Bootstrap CSS to offset iiNe addition. Monitor performance metrics in CI.

**Risk 7: Figma File Management**
- **Issue**: Keeping Figma files in sync with code changes over time
- **Mitigation**: Establish a process for updating Figma when UI changes occur. Document how to use Figma as source of truth. Consider quarterly design reviews to sync.

## Migration Plan

**Phase 1: Setup (Design)**
1. Create Figma project with design system (tokens, colors, typography, spacing, breakpoints)
2. Create component specifications for iiNe components
3. Create page mockups at key breakpoints (mobile, tablet, desktop)
4. Document dark mode design and color adjustments
5. Figma handoff documentation for developers

**Phase 2: Dependencies**
1. Install Tailwind CSS, PostCSS, autoprefixer via npm
2. Install @eightrayedsun/iine v1.0.0-beta.1
3. Create tailwind.config.js with custom theme (colors, fonts, breakpoints)
4. Create postcss.config.js with Tailwind and autoprefixer
5. Update Vite config to process CSS through PostCSS
6. Update App.vue to remove Bootstrap imports; add Tailwind directives (if applicable)

**Phase 3: Component Migration (Incremental)**
1. Migrate one page at a time (e.g., Home → About → Photography → etc.)
2. For each page:
   - Replace custom components with iiNe equivalents
   - Replace Bootstrap classes with Tailwind utilities
   - Add `dark:` prefixed utilities for dark mode
   - Test responsive design at key breakpoints
   - Run existing test suite
3. Migrate layout components last (Header, MainNav) so they're available to all pages

**Phase 4: Cleanup**
1. Remove Bootstrap from package.json and vite.config.js
2. Delete src/styles/variables.scss (migrate values to tailwind.config.js)
3. Audit all remaining SCSS files; convert to Tailwind or remove
4. Remove Bootstrap CSS from global styles
5. Update README with new build instructions and Tailwind setup

**Phase 5: Testing & Optimization**
1. Full regression test suite (unit + visual)
2. Test responsive design at all breakpoints
3. Test light and dark themes on all pages
4. Performance audit: bundle size, CSS size, rendering performance
5. Accessibility audit: contrast, WCAG compliance

**Phase 6: Documentation & Deployment**
1. Update project README with Tailwind and iiNe setup
2. Create developer guide for using Tailwind utilities and iiNe components
3. Update or archive Figma as source of truth
4. Deploy to production with monitoring

## Open Questions

- **Q**: Should responsive breakpoints exactly match Figma mockups, or use Tailwind's defaults?
  **Answer scope**: Design. Answer: Define in Tailwind config to match Figma; document in design.md if custom.

- **Q**: Which iiNe components does the project need? (Button, Input, Card, Header, Nav, etc.)
  **Answer scope**: Design. Answer: Figma component specs will document all needed components based on page mockups.

- **Q**: Should the blog widget and blog-specific components use iiNe, or stay custom?
  **Answer scope**: Design / Implementation. Answer: Include in Figma mockups; use iiNe where it has suitable components (cards, lists), custom where needed.

- **Q**: How should color overrides in components be handled (e.g., orange-primary vs orange-500)?
  **Answer scope**: Design. Answer: Figma will document token usage; Tailwind config will define exact mappings.

- **Q**: Should existing tests be updated during migration or after?
  **Answer scope**: Implementation. Answer: Update incrementally per component; easier to test as you go.
