# Design System Specification: NeuroFocus

## 1. Overview & Creative North Star: "The Digital Curator"

This design system is not a template; it is a dedicated environment for deep focus and intellectual consumption. The **Creative North Star** is "The Digital Curator"—a philosophy that treats every screen like a high-end editorial gallery. 

To achieve a "Premium, Calm" aesthetic, we move away from the rigid, boxed-in layouts of standard SaaS products. Instead, we embrace **intentional asymmetry**, **breathable white space**, and **tonal depth**. The interface should feel like stacked sheets of premium vellum—tangible, soft, and quiet. We break the "digital grid" by allowing elements to overlap slightly and by prioritizing a reading experience that feels more like a physical book than a mobile app.

---

## 2. Colors: Tonal Atmosphere

Our palette eschews harsh contrasts in favor of warmth and depth. The goal is "comfortable contrast" for long-form reading sessions.

### Core Palette
*   **Surface (#fbf9f6):** Our primary stage. A warm, off-white that reduces eye strain compared to pure hex-white.
*   **Primary (#596060):** A sophisticated slate-grey used for structural intent and high-level navigation.
*   **Tertiary (#496553):** A muted "Academic Green" used sparingly to highlight intelligence and growth.

### The "No-Line" Rule
**Explicit Instruction:** Do not use 1px solid borders for sectioning or containment. 
Boundaries must be defined through **Background Color Shifts**. For example, a `surface-container-low` (#f5f3f0) sidebar sitting against a `surface` (#fbf9f6) main content area creates a natural, sophisticated break without the "cheapness" of a hairline stroke.

### Surface Hierarchy & Nesting
Treat the UI as a physical stack. Use tiers to guide the eye:
*   **Background / Surface:** The base foundation.
*   **Surface-Container-Low:** Subtle inset areas or secondary side-panels.
*   **Surface-Container-Highest:** Active cards or focused modal elements that need to "pop" forward.

### Signature Textures (Glass & Gradients)
To provide "visual soul," use a subtle linear gradient on primary CTAs transitioning from `primary` (#596060) to `primary-dim` (#4d5454). For floating navigation menus, use **Glassmorphism**: a semi-transparent `surface` color with a `backdrop-blur` of 12px-20px to let background content bleed through softly.

---

## 3. Typography: The Editorial Voice

We utilize a dual-typeface system to balance modern digital readability with the authority of print journalism.

*   **The Display Voice (Newsreader):** Used for `display` and `headline` scales. This serif face provides the "Intelligent" and "Premium" personality. Use it for article titles and major section headers to signal a start to the reader’s journey.
*   **The Functional Voice (Manrope):** Used for `title`, `body`, and `label` scales. A geometric sans-serif that remains legible even at small scales. It handles the "modern, digital" aspect of the brand.

**Hierarchy Note:** 
*   **Display-LG (3.5rem):** Use with generous top-margin (3x the standard) to create an "Editorial Cover" feel.
*   **Body-LG (1rem):** Set with a generous line-height (1.6 - 1.8) to ensure immersive reading.

---

## 4. Elevation & Depth: Tonal Layering

Traditional drop shadows are too aggressive for a "Calm" system. We define depth through light and layering.

*   **The Layering Principle:** Place a `surface-container-lowest` (#ffffff) card on a `surface-container-low` (#f5f3f0) section. The slight shift in warmth creates a "soft lift" that feels organic.
*   **Ambient Shadows:** For floating elements (Modals, Hovered Cards), use a shadow with a blur radius of 30px-50px and an opacity of 4-6%. The shadow color should be tinted with `on-surface` (#30332f) rather than pure black.
*   **The "Ghost Border" Fallback:** If accessibility requires a border, use `outline-variant` (#b1b3ad) at **15% opacity**. It should be a suggestion of a line, not a boundary.

---

## 5. Components: Refined Primitives

### Buttons
*   **Primary:** Filled with `primary` (#596060), text in `on-primary`. Use `md` (0.375rem) roundedness.
*   **Secondary:** No fill. Use a "Ghost Border" or simply a weight increase in the text.
*   **Tertiary:** Text-only with an underline that appears only on hover.

### Cards & Lists
*   **Rule:** Forbid divider lines. 
*   **Execution:** Separate list items using `1.5rem` of vertical white space. For cards, use a shift to `surface-container-low` on hover rather than an elevation jump.

### Input Fields
*   Background should be `surface-container-highest` (#e2e3dd) with a bottom-only "Ghost Border." Focus states transition the border to `primary` at 50% opacity.

### Navigation (The Floating Rail)
*   Instead of a pinned header, use a floating navigation bar centered at the bottom of the viewport. Apply Glassmorphism and an `Ambient Shadow` to give it a "hovering vellum" effect.

### NeuroFocus Signature Component: "The Reading Focus Mode"
*   A component that hides all UI elements except the text, utilizing `surface-dim` (#d9dbd4) to vignette the edges of the screen, drawing the user's eye exclusively to the `Newsreader` typography.

---

## 6. Do's and Don'ts

### Do:
*   **Do** use asymmetrical margins (e.g., 15% left margin, 5% right margin) for editorial layouts.
*   **Do** lean into `surface-container` tiers for hierarchy instead of lines.
*   **Do** ensure all "On-Surface" text uses the `on-surface-variant` (#5d605b) for secondary information to keep the visual noise low.

### Don't:
*   **Don't** use pure #000000 black or #FFFFFF white unless specified for "lowest" surface containers.
*   **Don't** use 1px borders to separate content; it breaks the "Paper-like" immersion.
*   **Don't** use high-speed animations. All transitions (hover, page loads) should use a `cubic-bezier(0.4, 0, 0.2, 1)` easing over 300ms-500ms to feel "calm."