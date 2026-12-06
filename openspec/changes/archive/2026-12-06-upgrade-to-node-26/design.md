# Design

## Context

The current project uses Node 18.19.0 in the Dockerfile (see `/Dockerfile` - build stage). The application is a Vue 3 SPA built with Vite, using modern JavaScript features. The build process uses yarn and includes ESLint linting and unit tests via vue-cli-service. See proposal.md for motivation.

## Goals / Non-Goals

**Goals:**
- Update the Dockerfile to use Node 26.14.0 for the build stage
- Ensure all dependencies remain compatible or update them as needed
- Verify the existing test suite passes on Node 26
- Document any breaking changes from Node 18 to Node 26

**Non-Goals:**
- Modernizing the entire codebase to use Node 26-only features
- Updating build tooling beyond what's necessary for Node 26 compatibility
- Changing deployment architecture or switching package managers (staying with yarn)

## Decisions

**Decision 1: Update Dockerfile to Node 26.14.0**
- **Chosen**: Change `FROM node:18.19.0` to `FROM node:26.14.0` in the build stage
- **Rationale**: Node 26 is the latest LTS with extended support (April 2027). Upgrading directly to the latest LTS reduces future upgrade frequency.
- **Alternatives Considered**:
  - Stay on Node 18: Loses security updates (EoL April 2024), misses performance improvements
  - Use Node 22 LTS: Would require another upgrade soon; Node 26 is preferable for longevity

**Decision 2: Verify existing tests pass without code modifications**
- **Chosen**: Run existing test suite on Node 26 first to identify compatibility issues before making fixes
- **Rationale**: Most dependencies are likely compatible; identifying actual issues is faster than proactive updates
- **Alternatives Considered**:
  - Proactively update all dependencies: Unnecessary work if most are already compatible

**Decision 3: Keep package manager as yarn**
- **Chosen**: Continue using yarn for consistency; do not switch to npm
- **Rationale**: Project is established with yarn workflows; no need for migration friction
- **Alternatives Considered**:
  - Switch to npm: Added complexity; yarn works fine with Node 26

**Decision 4: Update dependencies only if required for Node 26 compatibility**
- **Chosen**: Review and update packages in package.json if tests fail or compatibility warnings appear on Node 26
- **Rationale**: Minimal dependency changes reduce risk and testing burden
- **Alternatives Considered**:
  - Upgrade all dependencies to latest: Creates unrelated risk; test results may be hard to attribute to Node 26 vs. newer packages

## Risks / Trade-offs

[Risk] Undiscovered Node 26 incompatibilities in dependencies or application code
→ **Mitigation**: Comprehensive test suite (unit tests, linting, build verification) catches issues early

[Risk] Some dependencies may require patch updates
→ **Mitigation**: Update only packages that fail tests or report compatibility warnings; pin patch versions in yarn.lock

[Risk] Performance or behavior differences between Node 18 and Node 26
→ **Mitigation**: Existing test suite includes unit tests and linting that validate runtime behavior

## Migration Plan

1. Update Dockerfile: Change Node 18.19.0 to Node 26.14.0
2. Run yarn install on Node 26 to identify any dependency resolution issues
3. Run the full test suite (yarn test:unit, yarn lint) on Node 26
4. Update package.json version constraints if certain dependencies are identified as incompatible
5. Verify build succeeds (yarn build) on Node 26
6. Merge changes and push to trigger CI/CD pipelines for end-to-end validation

## Open Questions

None at this time - the requirements and approach are clear enough to proceed with implementation.
