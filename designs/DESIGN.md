# Design System Strategy: The Biological Manuscript

## 1. Overview & Creative North Star
The Creative North Star for this design system is **"The Biological Manuscript."** 

We are moving away from the rigid, mechanical nature of traditional SaaS interfaces and toward an experience that feels organic, rhythmic, and high-end editorial. This system does not just "display" content; it cradles it. By prioritizing the "breath" of the layout—using generous negative space and a heartbeat-inspired motion language—we create a sanctuary for the user’s attention. 

We break the "template" look through **Intentional Asymmetry**. Do not feel forced to center everything. Allow text blocks to sit off-center, use overlapping layers to create depth, and let the typography scale do the heavy lifting of establishing hierarchy rather than using boxes or lines.

---

## 2. Colors & Surface Philosophy
The palette is rooted in a warm, haptic spectrum. It is designed to mimic the quality of premium heavy-stock paper under soft, natural gallery lighting.

### The "No-Line" Rule
**Explicit Instruction:** The use of 1px solid borders for sectioning or containment is strictly prohibited. Physical boundaries must be defined solely through background color shifts. For example, a `surface-container-low` section sitting on a `surface` background provides all the separation a user needs without the "clutter" of a stroke.

### Surface Hierarchy & Nesting
Treat the UI as a series of physical layers—stacked sheets of vellum or paper.
- **Base Layer:** `surface` (#fbf9f6)
- **Nested Content:** Use `surface-container-lowest` to `surface-container-highest` to create soft depth.
- **Example:** A card should not have a border; it should be a `surface-container-low` element sitting on a `surface` background, perhaps with a `surface-bright` highlight on hover.

### The "Glass & Gradient" Rule
To achieve cinematic depth, main CTAs and floating elements should utilize **Glassmorphism**.
- **Execution:** Apply `surface` or `primary-container` with 60-80% opacity and a `20px` to `40px` backdrop-blur. 
- **Signature Gradients:** Use a subtle linear gradient from `primary` to `primary-container` (at a 135-degree angle) for high-impact elements. This provides a "soul" to the color that flat hex codes cannot achieve.

---

## 3. Typography
Typography is our primary architectural tool. We use a "High-Contrast Scale" to ensure the interface feels like a curated journal rather than an app.

- **The Hero (Noto Serif/Parastoo):** Used for all `display` and `headline` roles. This is our "emotional" layer. It should be typeset with slightly tighter tracking (-1% to -2%) for a modern, digital-editorial feel.
- **The Engine (Manrope):** Used for `title`, `body`, and `label` roles. This is our "functional" layer. It should have generous line heights (1.5x to 1.6x) and wider tracking (+2% to +5%) for `label-sm` to maintain legibility.

**Hierarchy Note:** Use `display-lg` to create "Moments of Silence"—large headers with ample white space around them to force the user to slow down and breathe.

---

## 4. Elevation & Depth
We eschew traditional material shadows in favor of **Tonal Layering**.

- **The Layering Principle:** Stacking tiers (e.g., `surface-container-lowest` card on a `surface-container-low` section) creates a natural, soft lift.
- **Ambient Shadows:** If a floating effect (like a Modal or Menu) is required, shadows must be "Ambient." 
    - **Color:** Use a 6% opacity version of `on-surface` (#313330).
    - **Blur:** Minimum `30px` to `60px` spread. Never use "tight" shadows.
- **The "Ghost Border" Fallback:** If a border is required for accessibility, it must be a "Ghost Border": use the `outline-variant` token at **15% opacity**.
- **Glassmorphism:** Use for persistent navigation or floating controls to allow the "Living" background motion to bleed through the UI, maintaining the "Sanctuary" feel.

---

## 5. Components

### The "Breathing" Button
Buttons are not blocks; they are focal points.
- **Primary:** `primary` background with `on-primary` text. Use `rounded-full` (9999px) for a soft, pebble-like feel.
- **States:** On hover, use a "Pulse" animation—a subtle 1.02x scale-up that follows a 3000ms easing curve (the heartbeat).
- **Secondary:** Use `primary-container` with no border.

### Chips & Tags
- **Style:** Use `surface-container-high` for the background.
- **Interactions:** Use `rounded-md` (0.75rem). Avoid sharp corners.

### Inputs & Text Fields
- **Visuals:** Forgo the "box." Use a `surface-container-highest` bottom-only bar or a soft-filled background with `rounded-sm`. 
- **Focus State:** Transition the background to `primary-container` slowly (500ms) rather than a harsh border color change.

### Cards & Lists
- **The Rule of Space:** Forbid divider lines. Use vertical white space (8px, 16px, 24px) to separate items.
- **List Items:** On hover, transition the background to `surface-container-low`.

### Modes: Focus, Story, & Deep
- **Focus (Stable):** High legibility. Uses `primary` and `surface` with standard spacing.
- **Story (Emotional):** Increases `display-lg` usage. Uses `secondary` (#6a5d4e) accents. Transitions are 20% slower.
- **Deep (Meditative):** The UI fades. Uses `tertiary` (#5d632f) tones. Contrast is reduced (use `on-surface-variant` for text). Elements "pulse" at 4-count breath cycles (4s inhale/fade-in, 4s exhale/fade-out).

---

## 6. Do’s and Don’ts

### Do:
- **Do** embrace asymmetry. Let a headline sit in the top left while the body sits in the bottom right.
- **Do** use the "Heartbeat" easing: `cubic-bezier(0.4, 0, 0.2, 1)`.
- **Do** treat "White Space" as a functional component. It is as important as a button.
- **Do** use `on-surface-variant` for secondary information to maintain a low-stress visual environment.

### Don’t:
- **Don’t** use pure black (#000000). Always use `on-surface` (#313330).
- **Don’t** use sharp `none` corners. Always default to `md` (0.75rem) or `lg` (1rem).
- **Don’t** use "Pop" or "Bounce" animations. Transitions must be "Glide" or "Fade."
- **Don’t** use 100% opaque borders. They break the paper-like illusion of the Sanctuary.