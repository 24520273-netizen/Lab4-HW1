AI Failure Audit
================

Project: Lab 4 - Homework 1

Purpose
- Record actual AI-generated implementation failures.
- Analyze root causes.
- Document corrections and verification results.

Audit Log
---------

No AI-generated failures have been recorded yet.

Future Entry Template
- Failure ID:
- Date:
- Affected File:
- Problem:
- Root Cause:
- Correction:
- Verification:
- Prevention:

Failure ID: AI-001
Affected File: scripts/optimize-build.mjs

Problem:
Responsive image preload was injected before viewport metadata.

Root Cause:
The generated optimization script did not account for viewport
initialization order.

Potential Impact:
Incorrect responsive image selection and unnecessary image downloads.

Correction:
Inject the preload script immediately after viewport metadata.

Verification:
Pending Lighthouse and browser network verification.

Failure ID: AI-002
Affected Environment: Vitest, jsdom and axe-core

Problem:
Accessibility testing emitted an unimplemented Canvas API warning.

Root Cause:
The test environment lacked the Canvas implementation required
by an accessibility checking operation.

Impact:
All 62 automated tests passed, but the test output contained
an unexpected runtime warning.

Correction:
Installed @napi-rs/canvas as a development dependency.

Verification:
Automated tests passed without the Canvas API warning.

Failure ID: AI-003
Affected File: src/components/PhotoCard.jsx

Problem:
Axe-core detected label-content-name-mismatch violations
on all twelve photo-opening buttons.

Root Cause:
The visible button text did not match its accessible name.

Impact:
WCAG 2.5.3 Label in Name violation.

Correction:
Aligned visible photo button labels with their accessible names.

Verification:
Verified: 62/62 automated tests passed, including all 12 accessibility tests. Lint, production build and all 60 image asset checks passed.
