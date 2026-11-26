Task Decomposition
==================

HOMEWORK 1 - Production Multi-Route Photo & Evidence Gallery SPA

STEP 1 - Project Initialization
- [x] Initialize React and Vite.
- [x] Install React Router v7.
- [x] Install testing dependencies.
- [x] Create mandatory documentation.
- [x] Configure testing environment.
- [x] Verify lint, tests and build.

STEP 2 - Multi-Route Architecture
- [x] Define routing contracts.
- [x] Implement shared layout and navigation.
- [x] Implement Home, Gallery, About and Not Found pages.
- [x] Create photo dataset.
- [x] Implement responsive gallery grid.

STEP 3 - URL State and Category Filtering
- [x] Define filtering contracts.
- [x] Write failing tests.
- [x] Implement useSearchParams.
- [x] Synchronize category with URL.
- [x] Handle invalid query parameters.
- [x] Verify deep linking.

STEP 4 - Native Dialog Lightbox
- [x] Define lightbox contracts.
- [x] Write failing tests.
- [x] Implement native HTML dialog.
- [x] Synchronize photoId with URL.
- [x] Preserve category when closing.
- [x] Support Escape and keyboard navigation.

STEP 5 - Accessibility and Performance
- [x] Verify WCAG 2.2 AA requirements.
- [x] Implement focus management.
- [x] Verify responsive layout.
- [x] Optimize images and rendering.
- [x] Measure Lighthouse Performance.

STEP 6 - Final Verification
- [ ] Verify routing and browser navigation.
- [ ] Verify direct URL loading.
- [ ] Run automated tests.
- [ ] Verify lint and production build.
- [ ] Collect evidence.
- [ ] Finalize README and AI failure audit.

Git Commit Plan
---------------

01. chore: initialize gallery project
02. docs: define architecture and project contracts
03. feat: implement multi-route gallery layout
04. feat: add responsive photo gallery
05. test: define URL state and filter contracts
06. feat: implement URL-based category filtering
07. test: define native lightbox behavior
08. feat: implement URL-synced native lightbox
09. fix: improve accessibility and focus management
10. perf: optimize gallery rendering and images
11. test: verify production gallery workflows
12. docs: finalize homework and audit evidence




Gallery URL State Contract
--------------------------

- The URL is the single source of truth for category selection.
- Supported categories: all, nature, architecture, urban, evidence.
- Missing or invalid categories fall back to all photos.
- Selecting all removes the category query parameter.
- Category changes preserve unrelated query parameters.
- Active category controls expose aria-pressed.
- Browser back and forward restore category selection.
- Direct URLs restore the corresponding gallery filter.
- Filtering must not duplicate URL state in local React state.


Native Dialog Lightbox Contract
-------------------------------

- Use the native HTML dialog element.
- Use useRef to reference the dialog.
- Use showModal and close to control its visibility.
- Use photoId in the URL as the single source of truth.
- Opening a photo adds photoId to the current URL.
- Closing the dialog removes only photoId.
- Preserve category and unrelated query parameters.
- Support direct URLs and browser history.
- Invalid photo identifiers must not crash the application.
- Provide an accessible dialog name.
- Provide an accessible close button.
- Handle native cancel and close events.
- Support Escape and keyboard navigation.
- Restore focus to an appropriate element after closing.
- Verify native dialog behavior in a real browser.



