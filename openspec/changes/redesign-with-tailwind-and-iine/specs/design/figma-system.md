# Spec Delta: Figma Design System

## Purpose

Provide a comprehensive Figma design system documenting the visual design, component library reference, design tokens, and mockups for all application pages to serve as the single source of truth for the UI redesign and guide implementation.

## ADDED Requirements

### Requirement: Figma project structure

The system SHALL create a Figma project organized by domain with separate files or pages for components, design tokens, and page mockups, allowing designers and developers to reference the visual design during implementation.

#### Scenario: Figma project is created
- **WHEN** accessing the Figma workspace for edward-g.me
- **THEN** a new project file exists with organized structure for components, tokens, and pages

#### Scenario: Components file documents iiNe usage
- **WHEN** opening the components page in Figma
- **THEN** iiNe component types and variants are documented with visual examples

#### Scenario: Design tokens file exists
- **WHEN** opening the design tokens page
- **THEN** color tokens, typography scales, spacing system, and breakpoints are documented with values

### Requirement: Design token definitions

The system SHALL document all design tokens including colors (orange #ff9900, blue #0066ff, dark #010617, light #e6e4e4), typography (Questrial for body, Raleway for headings), spacing scale, and responsive breakpoints with their Tailwind CSS mappings.

#### Scenario: Colors are defined
- **WHEN** opening the design tokens section
- **THEN** primary colors match project variables: orange (#ff9900), link blue (#0066ff), dark background (#010617), light text (#e6e4e4)

#### Scenario: Typography tokens are defined
- **WHEN** reviewing typography settings
- **THEN** font families, sizes, line heights, and weights for body and heading text are documented

#### Scenario: Spacing and breakpoint tokens are defined
- **WHEN** checking responsive design values
- **THEN** spacing scale (margin/padding), gaps, and breakpoints (mobile, tablet, desktop) are documented

### Requirement: Component specifications and documentation

The system SHALL create detailed component specifications for each iiNe component used in the application, including variant states (default, hover, active, disabled, dark mode), props mapping, and usage examples.

#### Scenario: Button component specification
- **WHEN** viewing button component documentation
- **THEN** all variants (primary, secondary, danger), states (default, hover, active, disabled), and responsive sizes are shown

#### Scenario: Layout component specification
- **WHEN** reviewing header, navigation, and footer specifications
- **THEN** responsive behavior, responsive breakpoint changes, and content zones are documented

#### Scenario: Form components are specified
- **WHEN** viewing form input, select, and textarea components
- **THEN** focus states, validation states, error messages, and dark mode variants are shown

### Requirement: Page mockups for all application views

The system SHALL create Figma mockups for all application pages (Home, About, Music, Photography, Gaming) showing the redesigned layout, component usage, and responsive behavior at key breakpoints.

#### Scenario: Home page mockup exists
- **WHEN** opening the page mockups section
- **THEN** Home page designs are visible at mobile, tablet, and desktop breakpoints

#### Scenario: About page mockup exists
- **WHEN** reviewing page mockups
- **THEN** About page and its sub-pages (Bio, Facts, AboutSite) are mocked up with new design

#### Scenario: Content pages are mocked
- **WHEN** checking mockups
- **THEN** Music, Photography, Gaming, and blog-related pages show redesigned layouts and components

#### Scenario: Responsive breakpoint mockups
- **WHEN** reviewing any page mockup
- **THEN** designs show behavior at 375px (mobile), 768px (tablet), and 1024px+ (desktop) breakpoints

### Requirement: Dark mode design specifications

The system SHALL create a comprehensive dark mode design specification showing all components and pages in dark theme, with color adjustments and contrast validation.

#### Scenario: Dark mode color scheme is defined
- **WHEN** opening the dark mode section
- **THEN** dark backgrounds (#010617), light text (#e6e4e4), and adjusted accent colors are documented

#### Scenario: Components have dark mode variants
- **WHEN** reviewing component specifications
- **THEN** each component shows both light and dark mode states side-by-side

#### Scenario: Page mockups include dark mode
- **WHEN** checking page mockups
- **THEN** at least one mockup for each page shows dark theme rendering

### Requirement: Figma handoff and development documentation

The system SHALL provide documentation in Figma for developers including spacing measurements, component property values, responsive rules, and links to implementation resources, enabling developers to implement designs accurately.

#### Scenario: Measurements are available
- **WHEN** viewing any component in Figma
- **THEN** spacing, padding, margin, and dimension measurements are marked and visible

#### Scenario: CSS/Tailwind values are documented
- **WHEN** opening design token specifications
- **THEN** each token is mapped to its Tailwind utility class equivalent (e.g., `text-orange-primary`, `bg-dark-bg`)

#### Scenario: Implementation notes are present
- **WHEN** examining a complex component or layout
- **THEN** notes about state changes, interactions, or responsive behavior are documented
