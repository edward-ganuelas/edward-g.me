# Spec Delta: Dark Mode Implementation

## Purpose

Provide a robust dark mode implementation using Tailwind's native dark mode utilities with a toggle mechanism that persists user preference, ensuring all application UI elements display correctly in both light and dark themes.

## ADDED Requirements

### Requirement: Dark mode toggle mechanism

The system SHALL provide a user-accessible toggle control that switches between light and dark themes, persisting the user's preference across sessions using browser storage.

#### Scenario: Toggle switches theme
- **WHEN** user clicks the theme toggle control
- **THEN** the application switches between light and dark themes immediately

#### Scenario: Preference is persisted
- **WHEN** user switches to dark mode and closes the browser
- **THEN** on return, the application loads in dark mode if that was the user's last preference

#### Scenario: Default theme matches system preference
- **WHEN** new user visits application without prior preference
- **THEN** theme defaults to system preference (prefers-color-scheme) or light theme if system preference unavailable

### Requirement: Tailwind dark mode class implementation

The system SHALL apply Tailwind's `class` strategy for dark mode, activating when `.dark` class is present on the root HTML element, allowing all components to use `dark:` prefixed utilities.

#### Scenario: Dark class controls theme
- **WHEN** `.dark` class is applied to the HTML root element
- **THEN** all `dark:` prefixed utilities in components activate immediately

#### Scenario: Components use dark utilities
- **WHEN** viewing any component markup
- **THEN** `dark:` prefixed Tailwind utilities are available for theming (e.g., `dark:bg-dark-bg`, `dark:text-light-text`)

### Requirement: Comprehensive dark theme styling

The system SHALL ensure all UI elements, components, and pages have properly defined dark mode styling with adequate contrast and visual consistency. No element SHALL be unstyled or illegible in dark mode.

#### Scenario: Text is readable in dark mode
- **WHEN** in dark mode
- **THEN** all text has sufficient contrast against background (WCAG AA minimum 4.5:1 for normal text)

#### Scenario: Interactive elements are visible
- **WHEN** in dark mode
- **THEN** buttons, links, inputs, and other interactive elements are distinguishable and usable

#### Scenario: Cards and containers are distinguishable
- **WHEN** in dark mode
- **THEN** cards, containers, and content zones have distinct backgrounds or borders to separate from page background

### Requirement: Dark mode support for Figma design

The system SHALL document all dark mode color adjustments in the Figma design system, showing before/after comparisons for components and pages to guide implementation.

#### Scenario: Dark mode mockups exist
- **WHEN** viewing Figma design files
- **THEN** page and component mockups include dark mode variants

#### Scenario: Color mappings are documented
- **WHEN** reviewing design tokens in Figma
- **THEN** each color token has light and dark mode values clearly labeled

### Requirement: Dark mode in existing ThemeSelector component

The system SHALL integrate with the existing ThemeSelector.vue component, enhancing it to work with the new Tailwind dark mode implementation while maintaining backward compatibility.

#### Scenario: Theme toggle updates HTML class
- **WHEN** ThemeSelector toggles theme
- **THEN** the application properly adds or removes `.dark` class from the root element and stores preference

#### Scenario: Store state reflects theme
- **WHEN** checking application state
- **THEN** `isDarkTheme` store value correctly reflects the current theme selection

### Requirement: Dark mode CSS variable and utility compatibility

The system SHALL ensure custom color tokens and design system values work correctly in both light and dark themes, with no conflicts between Tailwind utilities and existing SCSS/CSS variables.

#### Scenario: Custom colors work in dark mode
- **WHEN** using custom color tokens like `text-orange-primary` in dark mode
- **THEN** colors display correctly against dark backgrounds without manual overrides

#### Scenario: SCSS variables migrated or removed
- **WHEN** checking CSS files
- **THEN** legacy SCSS variables (e.g., `$orange`, `$buttonGrey`) are either migrated to Tailwind config or removed in favor of utility classes
