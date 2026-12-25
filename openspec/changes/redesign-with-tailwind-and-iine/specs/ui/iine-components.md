# Spec Delta: iiNe Component Library Integration

## Purpose

Provide a comprehensive Vue 3 component library (@eightrayedsun/iine) pre-styled with Tailwind CSS as the primary system for building consistent, reusable UI elements across all pages and views.

## ADDED Requirements

### Requirement: iiNe package installation

The system SHALL make the iiNe component library (@eightrayedsun/iine v1.0.0-beta.1) available to the application as an npm dependency with proper import resolution for Vue components.

#### Scenario: iiNe is installed
- **WHEN** running `npm install`
- **THEN** @eightrayedsun/iine v1.0.0-beta.1 is installed in node_modules with all dependencies

#### Scenario: iiNe components can be imported
- **WHEN** importing a component from iiNe (e.g., `import { Button } from '@eightrayedsun/iine'`)
- **THEN** the import resolves correctly and the component is available for use

### Requirement: iiNe styled CSS is included

The system SHALL automatically include iiNe's pre-compiled stylesheet when the library is imported, applying Tailwind-based styles to all iiNe components without requiring manual style imports.

#### Scenario: iiNe components are styled on page load
- **WHEN** using any iiNe component in the application
- **THEN** the component's Tailwind styles are applied automatically and visually correct

### Requirement: Component replacement mapping

The system SHALL provide a mapping or reference guide for replacing existing custom components with equivalent iiNe components. All layouts, cards, buttons, navigation, and utility components SHALL have identified iiNe equivalents.

#### Scenario: Header component has iiNe equivalent
- **WHEN** reviewing the component migration guide
- **THEN** Header.vue is mapped to an iiNe header or layout component

#### Scenario: Button components have iiNe equivalent
- **WHEN** replacing custom button styles and markup
- **THEN** iiNe provides Button component with variants (primary, secondary, danger)

#### Scenario: Navigation components have iiNe equivalent
- **WHEN** replacing MainNav.vue navigation
- **THEN** iiNe provides navigation or menu components for use

### Requirement: iiNe component API compatibility

The system SHALL ensure all iiNe components used in the application maintain compatible APIs with the application's current component usage patterns (props, events, slots) where possible, with documented breaking changes where API updates are required.

#### Scenario: Props are documented
- **WHEN** integrating an iiNe component
- **THEN** component props, their types, and defaults are documented

#### Scenario: Events and slots are consistent
- **WHEN** using slots in iiNe components
- **THEN** slot names and emit events are clearly defined and testable

### Requirement: Dark mode support in iiNe components

The system SHALL ensure all iiNe components respect Tailwind's dark mode implementation, properly displaying in both light and dark themes when the `.dark` class is applied.

#### Scenario: iiNe components adapt to dark mode
- **WHEN** `.dark` class is applied to the document root
- **THEN** all iiNe components display with dark mode styling

#### Scenario: Color tokens work in dark mode
- **WHEN** an iiNe component uses the project's custom color tokens (orange, blue, dark backgrounds)
- **THEN** colors display correctly in both light and dark themes
