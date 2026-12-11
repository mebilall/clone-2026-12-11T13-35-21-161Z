# 00 — START HERE: Autonomous 1:1 Client-Side Canvas, Visual Editor & Full-Stack Reconstruction Blueprint

You are reconstructing a **100% functionally accurate, pixel-faithful, clean-room implementation** of **Webflow - Bilal's Dynamite Site** (`https://bilals-dynamite-site-223c81.design.webflow.com/?workflow=canvas`).

- **Detected Application Architecture:** `visual_dom_builder_with_iframe_canvas`
- **Canvas Isolation Model:** `iframe_artboard` (7 live iframe artboard(s), 48 CSSOM stylesheet(s), 1 visual screenshot(s))

> **NON-NEGOTIABLE RULE — CLIENT-SIDE EDITOR & INTERACTIVE CANVAS PARITY FIRST:**
> Never build fake static sidebars or an empty center canvas! Look at `02-ui-and-design-system/screenshots/00-workspace-baseline.png`, `02-ui-and-design-system/canvas-iframes/`, and `03-core-engines-and-stores/CLIENT-EDITOR-ARCHITECTURE.md`. Both **the multi-panel Editor Studio** AND **the live interactive Canvas Artboard that runs on the client side** must work end-to-end with real element selection, hover/resize gizmos, drag-and-drop insertion, Navigator tree reordering, responsive breakpoint switching, 2-way CSS class & style editing, inline text editing, undo/redo history, live preview mode, and clean HTML/CSS/React code export!

---

## Mandatory 5-Phase Execution Playbook (Follow Strictly in Order)

### Phase 1 — Visual Ground Truth, Design System & Stack Setup (`01-stack-and-dependencies/` & `02-ui-and-design-system/`)
1. Inspect `02-ui-and-design-system/screenshots/00-workspace-baseline.png`, `02-ui-and-design-system/panel-layout-blueprint.json`, and `02-ui-and-design-system/baseline-views/00-primary-workspace-preview.html`.
2. Import extracted CSS custom properties and `@keyframes` from `02-ui-and-design-system/tokens.css` (and reference `captured-cssom-bundle.css` + `cdp-dom-layout-snapshot.json` for exact panel dimensions, colors, borders, and typography).
3. Install detected open-source libraries directly instead of reinventing vendor primitives:
- `@tanstack/react-query` (data_fetching, confidence: medium)
- `react` (framework, confidence: high)
- `gsap` (motion_animation, confidence: high)
- `@xyflow/react` (node_graph_canvas, confidence: medium)
- `prosemirror-view` (rich_text_editor, confidence: high)
- `slate` (rich_text_editor, confidence: medium)
- `zustand` (state_management, confidence: medium)
- `@reduxjs/toolkit` (state_management, confidence: high)
- `immer` (state_management, confidence: medium)
- `@radix-ui/react-primitive` (ui_primitives, confidence: medium)
- `zod` (validation_schema, confidence: medium)
- `yup` (validation_schema, confidence: high)
- `grapesjs` (visual_dom_editor, confidence: medium)
- `@measured/puck` (visual_dom_editor, confidence: high)
- `@dnd-kit/core` (visual_dom_editor, confidence: high)

### Phase 2 — Client-Side Scene Graph, Live Canvas Artboard & Bidirectional Inspector (`03-core-engines-and-stores/`)
1. Read **`03-core-engines-and-stores/CLIENT-EDITOR-ARCHITECTURE.md`** and **`03-core-engines-and-stores/visual-editor-canvas-blueprint.json`** completely BEFORE writing UI components.
2. Build the client-side **Document Scene-Graph Store + CSS Class Cascade + Transaction Undo/Redo Stack** (`state-stores.json` & `editor-canvas-bindings.json`), backed by IndexedDB/localStorage so work persists immediately on the client.
3. Seed the initial editable canvas document using the captured artboard markup & styles in `02-ui-and-design-system/canvas-iframes/` so the canvas renders rich, real content on startup.
4. Build the **Live Interactive Canvas Engine** (`iframe_artboard`):
   - Real-time `<style>` sheet compilation inside the canvas for base classes, combo classes, `:hover` states, and responsive breakpoints (`Desktop`, `Tablet`, `Mobile Landscape`, `Mobile Portrait`).
   - Interactive hover outline, selection box with parent/duplicate/delete toolbar & resize handles, drag-and-drop insertion indicators, double-click `contenteditable` text editing, and bottom DOM breadcrumb trail.
5. Wire **100% of Left Panels** (Add Elements palette, Navigator hierarchy tree with drag-reparenting, Pages, Assets) and **Right Inspector Panels** (Class selector, Layout Flex/Grid, Spacing Box-Model, Size, Position, Typography, Backgrounds, Borders, Effects, Element Settings, Interactions) bidirectionally to the canvas store!
6. Integrate any Web Workers (`03-core-engines-and-stores/workers-ipc/`) and WebAssembly modules (`03-core-engines-and-stores/wasm-engines/`).

### Phase 3 — Feature-by-Feature Logic & Interaction Slices (`04-feature-slices/`)
Implement and verify every recorded Feature Slice using its V8-sliced AST closures (`executed-code/`), canvas DOM/style mutations (`state-and-db-diff.json`), pinned popovers, and post-action screenshots:
- Reconstruct all interactive editor, canvas, inspector, and persistence workflows from `03-core-engines-and-stores/CLIENT-EDITOR-ARCHITECTURE.md` and folders 01–06.

### Phase 4 — Full-Stack Persistence, API Routes & Realtime Sync (`05-backend-specification/`)
1. Implement REST endpoints in `05-backend-specification/openapi.yaml`, GraphQL operations in `graphql-schema.graphql`, and WebSocket/SSE channels in `realtime-protocol.json`.
2. Persist server entities using `05-backend-specification/inferred-database.prisma` and `endpoint-logic-matrix.md`, ensuring the client editor works smoothly both offline/local-first and synced with the backend.

### Phase 5 — End-to-End Verification & Obligation Audit (`06-verification-and-replay/`)
1. Walk every item in `06-verification-and-replay/obligation-ledger.json` (covering `client_canvas_and_editor`, `feature_slice`, `dependency`, `wasm_engine`, and `backend_endpoint`).
2. Run `node 06-verification-and-replay/mock-replay-env/verify-contracts.mjs <your-app-url>` and browser interaction checks until **100% of canvas, editor, inspector, undo/redo, preview/export, and API obligations pass with zero placeholder stubs**.
