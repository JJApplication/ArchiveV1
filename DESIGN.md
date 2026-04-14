# Design System: Apple-Inspired Archive Viewer
**Project ID:** ArchiveV1

## 1. Visual Theme & Atmosphere
Sleek, minimalist, and highly premium. The interface feels airy and unobstructed, prioritizing content over heavy UI chrome. It uses subtle glassmorphism (translucent blurs), fluid animations, and high-contrast typography to create a sense of depth and focus, closely mirroring Apple's official design language.

## 2. Color Palette & Roles
* **Crisp White (#FFFFFF):** Primary background color for cards and main surfaces to ensure maximum contrast.
* **Frost Gray (#F5F5F7):** Secondary background color used for the main app canvas to make white cards pop.
* **Deep Charcoal (#1D1D1F):** Primary text color for headings and high-emphasis body text.
* **Subtle Gray (#86868B):** Secondary text color for metadata, descriptions, and low-emphasis information.
* **Apple Blue (#0066CC):** Accent color for primary actions, links, and interactive states.
* **Translucent Overlay (rgba(255, 255, 255, 0.7)):** Used with backdrop blurs for sticky headers and glassmorphic elements.

## 3. Typography Rules
* **Font Family:** System default sans-serif (SF Pro, Inter, or standard system fonts).
* **Headers:** Semi-bold to Bold weights, tight letter spacing (tracking), conveying authority and clarity.
* **Body Text:** Regular weight, optimized line height (1.5) for comfortable reading.

## 4. Component Stylings
* **Cards/Containers:** Generously rounded corners (20px to 24px). Backgrounds are crisp white with whisper-soft diffused shadows (e.g., `box-shadow: 0 4px 24px rgba(0,0,0,0.06)`) to create a floating effect.
* **Buttons:** Pill-shaped (fully rounded) or softly rounded rectangles (12px). Smooth hover transitions with slight scale-down or opacity changes.
* **Iframes/Media:** Seamlessly integrated into cards with matching border-radius, avoiding harsh, sharp edges.
* **Badges/Counters:** Small, pill-shaped indicators using secondary backgrounds and subtle text colors.

## 5. Layout Principles
* **Whitespace Strategy:** Generous margins and padding. Content breathes well with clear visual hierarchy.
* **Grid Alignment:** Centered maximum-width container for the main layout, adapting gracefully to different screen sizes using responsive CSS grids for the card layout.
* **Header:** Sticky top navigation with glassmorphic blur, ensuring context is never lost while scrolling.