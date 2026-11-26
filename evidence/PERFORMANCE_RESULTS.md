
Performance Optimization Results
--------------------------------

Measurement Tool: Lighthouse CLI 13.6.0
Environment: Vite Production Preview
Throttling: Standard Lighthouse presets

Desktop Results:
- Gallery Performance: 100/100
- Gallery Accessibility: 100/100
- Gallery LCP: 493.24 ms
- Gallery TBT: 0 ms
- Lightbox Performance: 100/100
- Lightbox Accessibility: 100/100
- Lightbox LCP: 528.32 ms
- Lightbox TBT: 0 ms

Mobile Results:
- Gallery Performance: 99/100
- Lightbox Performance: 99/100
- Accessibility: 100/100
- Previous CLI measurements consistently achieved 99/100.
- Mobile Performance remains one point below 100.

Implemented Optimizations:
- WebP image conversion and compression.
- Responsive image sizes: 400, 480, 600, 800 and 1000 pixels.
- Native picture elements.
- Responsive image preloading after viewport metadata.
- Inline production CSS.
- Lazy loading for non-critical images.
- High fetch priority for critical images.
- Low fetch priority for background gallery images.
- Explicit image dimensions to prevent layout shifts.

Conclusion:
The application achieves the 100/100 Lighthouse Performance
target under the standard Desktop preset.
Mobile Performance consistently achieved 99/100 in prior CLI runs.
No Lighthouse scoring rules or throttling settings were modified.
