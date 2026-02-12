# Specification

## Summary
**Goal:** Build PhysiVision AI as a web app that parses physics word problems into structured data and drives interactive 2D canvas simulations, charts, and step-by-step explanations for Projectile, SUVAT, and Newton’s Laws scenarios.

**Planned changes:**
- Create a cohesive modern frontend shell/theme (non-blue/purple palette) with consistent layout, typography, and component styling.
- Add the core UX flow: problem input textarea, parse action, and results panel showing detected scenario type plus structured JSON (with clear error handling).
- Implement a Motoko single-actor backend API with a deterministic rule-based parser that classifies and returns a normalized physics schema for Projectile, SUVAT, and Newton; return structured errors when unsupported.
- Wire frontend to backend using React Query mutation with loading/error states, caching the latest successful result, and keeping state resilient within the session.
- Build interactive HTML5 Canvas simulations:
  - Projectile motion trajectory animation with axes/ground plus play/pause/reset and time scrubbing.
  - SUVAT: 1D constant-acceleration motion visualization.
  - Newton: 1D block with applied force and optional friction; acceleration derived from forces.
- Add per-scenario parameter controls (sliders/number inputs with units) that update simulations and computed outputs live.
- Render synchronized position/velocity/acceleration charts over time using Chart.js, including a current-time marker/cursor.
- Provide a step-by-step explanation panel with equations and substituted values that updates with parameters.
- Add a deterministic “What-if” input to apply pattern-based parameter modifications with in-UI help and safe failure messaging.
- Add Framer Motion animations for transitions and panel interactions without impacting simulation performance.
- Include sample test problems (≥2 per scenario) as clickable presets in the UI and list the same samples in documentation.
- Add README documentation: local setup for the Internet Computer template, config notes, troubleshooting, and the parser schema with example payloads.
- Add generated brand assets (logo + icon/favicon) stored under `frontend/public/assets/generated` and used in the UI header and favicon/app icon.

**User-visible outcome:** Users can pick or enter a physics word problem, parse it into structured JSON with a detected scenario type, and then interact with a matching 2D simulation (controls + time scrub), synchronized charts, and an updating step-by-step explanation; they can also apply simple “what-if” modifications and see everything update instantly.
