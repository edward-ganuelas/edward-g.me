# Spec Delta: Tailwind CSS Integration

## Purpose

Provide a utility-first CSS framework integrated into the Vite build pipeline with theme configuration that aligns with the project's existing color scheme, dark mode support, and performance optimizations for production builds.

## ADDED Requirements

### Requirement: Tailwind CSS build integration

The system SHALL process all Vue components and CSS files through Tailwind CSS during the build pipeline, applying utility classes and generating optimized CSS for production.

#### Scenario: Development build includes Tailwind styles
- **WHEN** running `npm run dev`
- **THEN** Tailwind CSS is processed and all utility classes in Vue templates and CSS files are compiled

#### Scenario: Production build optimizes CSS
- **WHEN** running `npm run build`
- **THEN** Tailwind CSS generates optimized CSS with unused utility classes removed (tree-shaking)

### Requirement: Tailwind configuration with custom theme tokens

The system SHALL provide a Tailwind CSS configuration file (tailwind.config.js) that extends the default theme with custom color tokens matching the project's existing design: primary orange (#ff9900), link blue (#0066ff), dark backgrounds (#010617), and light text (#e6e4e4).

#### Scenario: Custom colors are available in templates
- **WHEN** a component uses Tailwind utility classes like `text-orange-primary`, `text-blue-link`, `bg-dark-bg`
- **THEN** those classes resolve to the configured custom colors

#### Scenario: Tailwind config extends default theme
- **WHEN** using Tailwind utilities not customized (e.g., spacing, sizing)
- **THEN** default Tailwind values are available alongside custom tokens

### Requirement: Dark mode support

The system SHALL enable Tailwind's native dark mode using the `class` strategy, allowing components to use `dark:` prefixed utilities that activate when a `.dark` class is applied to the HTML root element.

#### Scenario: Dark mode utilities are available
- **WHEN** a component uses utilities like `text-blue-link dark:text-blue-link-dark`
- **THEN** those utilities work correctly in both light and dark themes

#### Scenario: Dark mode activation
- **WHEN** the application applies `.dark` class to the document root
- **THEN** all `dark:` prefixed utilities in components activate immediately

### Requirement: PostCSS and autoprefixer configuration

The system SHALL configure PostCSS with Tailwind CSS and autoprefixer plugins to ensure proper CSS processing and browser vendor prefixes for target browsers.

#### Scenario: PostCSS processes CSS correctly
- **WHEN** running the build
- **THEN** PostCSS pipeline includes Tailwind CSS and autoprefixer without configuration errors

#### Scenario: Vendor prefixes are added
- **WHEN** CSS properties require browser vendor prefixes
- **THEN** autoprefixer adds appropriate prefixes (e.g., `-webkit-`, `-moz-`) for target browsers

### Requirement: Tailwind content configuration

The system SHALL configure Tailwind's `content` array to scan all Vue, HTML, and JavaScript files in the src directory, ensuring all utility class usages are detected and included in the final CSS.

#### Scenario: All Vue files are scanned for utilities
- **WHEN** adding a new Tailwind utility class in any Vue component in src/
- **THEN** the utility is included in the generated CSS on rebuild

#### Scenario: Unused utilities in excluded files are removed
- **WHEN** running production build with Tailwind content configuration
- **THEN** utilities only used in excluded directories are tree-shaken and removed
