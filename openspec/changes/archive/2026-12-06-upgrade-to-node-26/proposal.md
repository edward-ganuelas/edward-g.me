# Proposal

## Why

Node 18 (currently in use) will reach end-of-life on April 30, 2024. Node 26 is the latest LTS release with extended support through April 2027, providing security updates, performance improvements, and modern JavaScript features. Upgrading ensures the project maintains security compliance, benefits from performance optimizations, and aligns with current Node.js best practices.

## What Changes

- Update the Dockerfile base image from `node:18.19.0` to `node:26.14.0`
- Update package.json engine constraints to reflect Node 26 as the minimum supported version
- Add or update test cases to verify compatibility with Node 26
- Update build and deployment processes to use Node 26

## Capabilities

### New Capabilities

- `node-26-compatibility`: Ensure the application and its build process are fully compatible with Node 26 LTS, including verified test coverage for critical runtime features

### Modified Capabilities

## Impact

- Dockerfile: Update base Node image from 18 to 26
- Build process: Node 26 may have minor dependency resolution changes
- Dependencies: May need compatibility updates for certain packages
- Tests: Existing tests should pass on Node 26; additional tests may be added for version-specific features
- Production environment: Deployment containers will run Node 26
