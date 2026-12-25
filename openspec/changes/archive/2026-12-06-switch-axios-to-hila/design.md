# Design

## Context

The project currently uses axios (1.8) for HTTP requests, specifically in Header.vue to fetch `/static/json/header.json`. The application is a Vue 3 SPA built with Vite. See proposal.md for motivation on switching to hila.

## Goals / Non-Goals

**Goals:**
- Replace axios dependency with hila throughout the codebase
- Maintain identical external behavior (same response handling, error handling)
- Reduce bundle size by switching to a lighter HTTP client
- Create unit tests to verify HTTP client behavior
- Establish a feature branch from dev for the upgrade

**Non-Goals:**
- Change the application's HTTP request patterns or component architecture
- Modify error handling behavior beyond what hila requires
- Add new HTTP features or capabilities beyond axios' current usage

## Decisions

**Decision 1: Hila as direct axios replacement**
- **Rationale**: Hila provides a simpler API surface that covers the GET request use case with no behavioral changes required at the component level. Response data remains accessible as `response.data`.
- **Alternatives considered**: 
  - Use native Fetch API: Would require more code changes and error handling in each component
  - Stay with axios: Keeps current implementation but misses bundle size benefits

**Decision 2: Single HTTP client usage point in Header.vue**
- **Rationale**: Currently only Header.vue imports and uses axios. We'll update this single usage point, making the change low-risk and minimal in scope.
- **Alternatives considered**: 
  - Refactor into a service layer first: Out of scope, unnecessary for this change

**Decision 3: Update documentation references to axios**
- **Rationale**: AboutSite.vue links to axios in a dependencies list. Update this to reflect the actual dependencies used.
- **Alternatives considered**: 
  - Leave documentation: Would create inaccuracy in the site

**Decision 4: Create unit tests for HTTP client behavior**
- **Rationale**: Tests verify that hila's response handling matches the expectations in Header.vue and covers both success and error scenarios, ensuring no behavioral regression.
- **Alternatives considered**: 
  - Manual testing only: Less reliable for catching regressions

## Risks / Trade-offs

[Risk] Hila API differences → Mitigation: Research hila API documentation and test locally before committing. Write tests to validate response structure matches axios expectations.

[Risk] Hila compatibility with existing build/test setup → Mitigation: Verify hila works with Vite and test suite early during implementation.

[Risk] Incomplete knowledge of hila package → Mitigation: Follow hila's README and examples closely; if API differences emerge, document findings and adjust implementation accordingly.

## Migration Plan

1. Create feature branch from dev
2. Install hila, remove axios from package.json
3. Update Header.vue to use hila instead of axios
4. Update AboutSite.vue documentation references
5. Create/update unit tests for HTTP client behavior
6. Test locally (dev server and test suite)
7. Commit changes and prepare for PR review
