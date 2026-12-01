---
name: prasino-reuse
description: Maintain shared layout and reusable code when adding or editing pages in the Prasino site.
---

# Shared site code

When adding or changing pages, reuse existing functions and shared components for repeated markup or behavior. Extract recurring code into a clearly named function or shared component when it makes maintenance simpler. Keep page-specific content in its page.

The shared header, navigation and footer are created by `assets/js/layout.js`. Load it before the theme scripts, and use the `data-navigation` attribute on the body for pages with navigation. Set its value to `eksoplismos` or `erga` for the corresponding top-level page; leave the value empty on subpages.

Keep links working from the site root and nested pages, including when the site is hosted in a subdirectory. Preserve the existing theme, gallery behavior and access to page content.
