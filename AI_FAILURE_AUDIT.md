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
