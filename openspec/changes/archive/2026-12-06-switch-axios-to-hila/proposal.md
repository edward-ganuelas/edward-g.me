# Proposal

## Why

The project currently uses axios for HTTP requests, but hila offers a modern, lightweight alternative with better performance and a simpler API surface. Switching to hila will reduce dependencies, improve bundle size, and provide a more maintainable HTTP client for the application's needs.

## What Changes

- Replace axios dependency with hila package in `package.json`
- Update the HTTP client usage in Header.vue component to use hila API
- Update documentation references to axios in AboutSite.vue
- Create unit tests to verify the HTTP client behavior remains unchanged
- Create a new feature branch from dev for the upgrade

## Capabilities

### New Capabilities
- `http-client`: HTTP client abstraction using hila for making requests and handling responses, replacing axios with a simpler, modern alternative

### Modified Capabilities
<!-- No existing specs modified; this is a dependency replacement maintaining backward compatibility at the component level. -->

## Impact

- **Dependencies**: Replaces axios (1.8) with hila
- **Components**: Header.vue component that fetches static/json/header.json
- **Documentation**: AboutSite.vue mentions axios in a links list
- **Testing**: New unit tests ensure HTTP client behavior is correct
- **Build**: Potential reduction in bundle size with the lighter hila library
