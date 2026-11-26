# Final Performance Results

Measurement Tool: Lighthouse CLI 13.6.0
Environment: Vite Production Preview
Configuration: Standard Lighthouse Mobile and Desktop presets

| Page | Device | Performance | Accessibility | LCP (ms) | TBT (ms) | CLS |
| --- | --- | ---: | ---: | ---: | ---: | ---: |
| Gallery | Desktop | 100 | 100 | 486.25 | 0 | 0 |
| Lightbox | Desktop | 100 | 100 | 525.87 | 0 | 0.005126 |
| Gallery | Mobile | 99 | 100 | 1958.63 | 38 | 0 |
| Lightbox | Mobile | 99 | 100 | 2035.04 | 0 | 0 |

## Conclusion

- Desktop Performance achieved 100/100 on both tested pages.
- Mobile Performance achieved 99/100 on both tested pages.
- Accessibility achieved 100/100 in all four reports.
- All measured LCP, TBT and CLS values remain within good thresholds.
- No Lighthouse scoring rules or throttling settings were modified.
- Measurements were collected after the final accessibility correction.

## Evidence

Raw JSON and HTML reports are available in evidence/lighthouse.
