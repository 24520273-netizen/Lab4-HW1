# FRAME. - Production Photo & Evidence Gallery SPA

## Project Overview

A production-oriented multi-route photo and evidence gallery built with React 19 and React Router v7.

The application focuses on URL-driven state management, responsive gallery layouts, native dialog interactions, accessibility and production performance.

## Technologies

- React 19
- React Router v7
- Vite
- Native CSS Grid
- Native HTML Dialog
- Vitest
- React Testing Library
- Axe-core
- ESLint
- Sharp
- Lighthouse CLI

## Features

- Multi-route Single Page Application.
- Home, Gallery, About and Not Found pages.
- Responsive photo gallery containing 12 photos.
- Four photo categories.
- URL-driven category filtering.
- URL-driven lightbox state.
- Direct URL access and deep linking.
- Browser Back and Forward navigation.
- Native dialog with showModal() and close().
- Keyboard navigation and Escape handling.
- Focus management and focus restoration.
- Safe handling of invalid URL parameters.
- Responsive WebP images.
- Lazy loading and critical image prioritization.

## Installation

npm install

## Development

npm run dev

## Production Build

npm run build

## Production Preview

npm run preview

## Application Routes

| Route | Description |
| --- | --- |
| / | Home page |
| /gallery | Photo gallery |
| /about | Project information |
| /gallery?category=nature | Category filtering |
| /gallery?photoId=photo-01 | Deep-linked lightbox |
| /gallery?category=nature&photoId=photo-01 | Combined URL state |
| Unknown route | 404 page |

## Architecture

The application uses React Router to manage navigation.

Gallery category and selected photo state are synchronized with URL search parameters instead of duplicated component state.

The photo gallery uses reusable components, a dedicated gallery parameters hook and a centralized photo dataset.

The lightbox uses the native HTML dialog element, controlled through React refs.

## Testing

npm run test

npm run lint

npm run verify:assets

npm run build

The automated test suites cover:

- Application smoke tests.
- Routing.
- Gallery rendering.
- Category filtering.
- Lightbox interactions.
- Accessibility.
- Performance-related behavior.
- Complete integration workflows.

## Accessibility

The application implements semantic HTML, accessible names, keyboard navigation, focus restoration and visible focus indicators.

Accessibility is evaluated using automated axe-core checks, Lighthouse and manual keyboard testing.

Automated checks alone do not guarantee complete WCAG 2.2 AA compliance.

## Performance Optimization

- WebP image conversion.
- Five responsive image widths.
- Native picture elements.
- Responsive srcSet and sizes.
- Lazy loading.
- Critical image fetch priority.
- Responsive image preloading.
- Inline production CSS.
- Explicit image dimensions.
- Reduced background image priority when the lightbox is open.

Final measurements are documented in the evidence directory.

## Development Methodology

The project follows the Contract - Fail Test - Implement - Refactor workflow where applicable.

Development is divided into incremental tasks with meaningful Git commits.

## Project Documentation

- project-rules.md
- TASK_DECOMPOSITION.md
- AI_FAILURE_AUDIT.md
- .env.example
- evidence/PERFORMANCE_RESULTS.md

## Evidence

The evidence directory contains automated testing logs, Lighthouse reports and submission screenshots when available.

## Environment Variables

No environment variables or backend services are required to run the application.

## Academic Context

University of Information Technology (UIT)

Course: Web Application Development

Assignment: Lab 4 - Homework 1
