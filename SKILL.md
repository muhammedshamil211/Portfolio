---
name: Frontend Design Mastery
description: Advanced guidelines and procedural memory for executing premium, dynamic frontend design tasks, including UI/UX, parallax, 3D, and cinematic flow within this portfolio project.
---

# Frontend Design Skill

This document acts as procedural memory for AI agents working on this project. When performing UI/UX or frontend development tasks, strict adherence to these guidelines is mandatory to ensure a premium, visually stunning outcome.

## 1. UI/UX Design & "Wow" Factor
- **Rich Aesthetics**: Every component must evoke a "wow" response. Do not settle for generic layouts or simple Minimal Viable Products (MVPs).
- **User-Centric Architecture**: Prioritize intuitive navigation, seamless user journeys, and cognitive ease. Use deliberate whitespace, structural clarity, and visual cues.
- **Glassmorphism & Depth**: Utilize backdrop filters, subtle box-shadows, and semi-transparent backgrounds to create depth and modern appeal (e.g., `backdrop-filter: blur(10px)`).
- **Color Palettes**: Avoid harsh, generic colors (e.g., standard red/blue/green). Use tailored, harmonious palettes. Rely on the established CSS variables: `var(--accent-green)` (#00d1b2) and `var(--accent-navy)` (#1e1e3f).
- **Gradients**: Use smooth, multi-stop gradients for backgrounds, overlays, or text highlights to add a premium touch.

## 2. Typography & Hierarchy
- **Modern Typography**: Strictly use the predefined Google Fonts: 
  - `var(--font-display)` (Montserrat) for bold, impactful headings.
  - `var(--font-sans)` (Inter) for highly readable body text.
  - `var(--font-condensed)` (Bebas Neue) for stylized, impactful metrics or short titles.
- **Hierarchy**: Maintain clear visual hierarchy through font sizes, weights, and muted text colors (`rgba(0,0,0,0.7)`) for secondary information.

## 3. Dynamic & Interactive Design (Micro & Macro Animations)
- **Micro-animations**: Static pages are unacceptable. Use CSS transitions (e.g., `transition: all 0.3s cubic-bezier(0.2, 0, 0.2, 1);`) for all hover states, button presses, and link interactions.
- **Hover Effects**: Interactive elements must respond to the user. Elevate cards on hover (`transform: translateY(-5px)`), enhance box-shadows, or scale images subtly (`transform: scale(1.05)`).
- **Complex Keyframes**: Implement sophisticated `@keyframes` for floating elements, glowing borders, infinite marquees, and pulsing indicators.
- **Reveal Animations**: Elements should elegantly transition into the viewport. Use `transform: translateY(30px); opacity: 0;` scaling to `translateY(0); opacity: 1;` when revealed.

## 4. Cinematic & Parallax Flow
- **Cinematic Pacing**: Sequence animations logically (staggered delays). Core elements should load first, followed smoothly by secondary components to mimic a choreographed cinematic opening.
- **Parallax Scrolling**: Implement multi-layered backgrounds and foregrounds moving at varying speeds relative to scroll. Use CSS `transform: translateZ()` or JS-based libraries (like Framer Motion/GSAP) for performant parallax depth.
- **Smooth Scroll**: Ensure the page transitions fluidly from section to section, utilizing lerp (linear interpolation) techniques or native smooth scrolling where appropriate.

## 5. 3D Flow & Spatial Interfaces
- **CSS 3D Transforms**: Utilize `perspective`, `rotateX`, `rotateY`, and `translateZ` to build immersive card flips, rotating carousels, and spatial geometric layouts.
- **Interactive 3D Elements**: Tie mouse movement to 3D rotation (`tilt` effect) so components physically react to the cursor's location, creating a tactile, Apple-like premium feel.
- **Canvas/WebGL Awareness**: When integrating advanced 3D assets (e.g., Three.js, React Three Fiber), ensure they are highly optimized, lazy-loaded, and gracefully degrade on lower-end devices.

## 6. Layout & Responsiveness
- **CSS Grid/Flexbox**: Leverage Grid for complex layout control and Flexbox for component alignment.
- **Fluid Sizing**: Use `clamp()`, `vw`, and `vh` for typography and spacing to ensure elements perfectly fit any screen size without clipping.
- **Strict Breakpoints**: Ensure flawless rendering at exact breakpoints: `1024px`, `768px`, `480px`, and `360px`.
- **Mobile First Adaptation**: Stack grids intelligently, adjust padding aggressively for smaller screens, and ensure Call-to-Action tap targets are 100% width on mobile devices.

## 7. Development Constraints
- **Vanilla CSS Modules**: Prefer Vanilla CSS modules (`*.module.css`) for specific component styling to maintain scoping and avoid collision.
- **No Placeholders**: If an image is required, generate a working demonstration asset or use high-quality existing assets. Do not use generic grey placeholder boxes. 
- **Accessibility & Performance**: Ensure sufficient contrast ratios, never use `overflow: hidden` on mobile in a way that clips readable content, and hardware-accelerate animations using `transform` and `opacity`.

*By invoking this skill, the AI commits to engineering a digital legacy, not just writing code.*
