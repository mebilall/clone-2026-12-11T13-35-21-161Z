# Client-Side Visual Editor & Interactive Canvas Architecture Specification

Target Application: **Webflow - Bilal's Dynamite Site**
Detected Architecture: **`visual_dom_builder_with_iframe_canvas`** (Confidence: **95%**)

> **CRITICAL REQUIREMENT FOR AI RECONSTRUCTION AGENT:**
> Do **NOT** render a static mockup or non-functional placeholder panels! The core value of this application lives **on the client side** inside its **Interactive Canvas Engine**, **Scene-Graph Store**, **Bidirectional Style/Settings Inspector**, **Drag-and-Drop Add/Navigator Trees**, and **Command Undo/Redo Stack**. Every panel, button, breakpoint toggle, canvas gizmo, and style property control MUST execute real client-side state updates and live-render on the canvas immediately!

---

## 1. Measured Multi-Panel Studio Topology
- **`center_canvas`** (`html.wf-doc.avoid-canvas-bar`, `999x632` at `(40, 0)`, `block`) — Controls: Generate a layout, File menu button, Design, CMS, Insights, Select a locale, Home, Users and agents currently viewing this site, Bilal Bill (active) on page Home, Comments (C)
- **`center_canvas`** (`body.wf-control.wf-iy6ndq`, `999x559` at `(40, 72)`, `block`) — Controls: Generate a layout, File menu button, Design, CMS, Insights, Select a locale, Home, Users and agents currently viewing this site, Bilal Bill (active) on page Home, Comments (C)
- **`center_canvas`** (`div.wf-1rzwxxs.wf-lkwk4z`, `981x559` at `(49, 72)`, `block`) — Controls: Generate a layout
- **`center_canvas`** (`iframe#site-iframe-next`, `981x560` at `(49, 72)`, `inline`) — Controls: container
- **`left_drawer`** (`iframe#responsive-images-iframe`, `240x2000` at `(40, -2000)`, `block`) — Controls: container
- **`left_rail`** (`div.left-sidebar-links`, `40x592` at `(0, 40)`, `flex (column)`) — Controls: Add Elements (A), Pages (P), Navigator (Z), Components (Shift A), Variables (V), Style selectors (G), Interactions (X), Assets (J), Libraries (L), Instructions
- **`right_inspector`** (`div#right-sidebar`, `241x592` at `(1039, 40)`, `block`) — Controls: Copilot Toggle, Triggers, Click interaction 4Custom Animation, Actions, New interaction, Interactions with GSAP (new), Rename, Interaction options, Close, New trigger

## 2. Live Canvas Viewport & Artboard Engine (`iframe_artboard`)
- **Iframe Artboard `site-iframe-next`** (`981x560`, 126 live DOM nodes) -> Saved 1:1 HTML at `02-ui-and-design-system/canvas-iframes/artboard-1-site-iframe-next.html`
- **Iframe Artboard `responsive-images-iframe`** (`240x2000`, 113 live DOM nodes) -> Saved 1:1 HTML at `02-ui-and-design-system/canvas-iframes/artboard-2-responsive-images-iframe.html`
- **Iframe Artboard `q7k2m8010129`** (`0x0`, 3 live DOM nodes) -> Saved 1:1 HTML at `02-ui-and-design-system/canvas-iframes/artboard-3-q7k2m8010129.html`
- **Iframe Artboard `oop-canvas-89220DE9`** (`960x720`, 6 live DOM nodes) -> Saved 1:1 HTML at `02-ui-and-design-system/canvas-iframes/artboard-4-oop-canvas-89220DE9.html`
- **Iframe Artboard `oop-canvas-B1164D0D`** (`960x720`, 9 live DOM nodes) -> Saved 1:1 HTML at `02-ui-and-design-system/canvas-iframes/artboard-5-oop-canvas-B1164D0D.html`
- **Iframe Artboard `oop-canvas-D3B735A7`** (`960x720`, 6 live DOM nodes) -> Saved 1:1 HTML at `02-ui-and-design-system/canvas-iframes/artboard-6-oop-canvas-D3B735A7.html`
- **Iframe Artboard `oop-canvas-DB449CA6`** (`960x720`, 6 live DOM nodes) -> Saved 1:1 HTML at `02-ui-and-design-system/canvas-iframes/artboard-7-oop-canvas-DB449CA6.html`

### Mandatory Canvas Capabilities to Implement:
1. **Isolated Artboard Rendering & Responsive Viewport Resizing:**
   - Render the user's editable document inside a dedicated **live `<iframe>` artboard** (or isolated Shadow/Canvas stage matching `iframe_artboard`) so responsive `@media` queries (`1280px` Desktop, `768px` Tablet, `568px` Mobile Landscape, `375px` Mobile Portrait) trigger authentically when switching breakpoints in the Top Toolbar, plus smooth zoom (`25%–200%`)!
2. **Dynamic CSS Style Sheet Compiler:**
   - Compile `stylesByClassName` + per-breakpoint rules + `:hover`/`:focus` pseudo-states into a live `<style id="designer-compiled-css">` tag inside the canvas document in real time (<16ms) whenever any control in the Right Inspector changes!
3. **Interactive Canvas Selection, Hover, Drag-Drop & Inline Text Editing Gizmos:**
   - Hover bounding-box outline + element tag/class badge
   - Selected element crisp outline + top action toolbar (parent, duplicate, delete) + 8-point resize handles
   - Drag-and-drop insertion indicator line (before / inside / after target container)
   - Double-click inline rich-text editing cursor inside canvas node
   - Bottom DOM hierarchy breadcrumb trail (Body > Section > Container > Selected Node)

## 3. Client-Side Scene-Graph Store & Undo/Redo Command Stack (Zustand / Immer)
- Persist project pages, normalized element map (`Record<NodeId, EditorNode>`), reusable CSS classes (`Record<ClassName, ResponsiveStyleObject>`), assets, and CMS/component definitions in **Zustand + IndexedDB** (and sync to backend REST/WebSocket routes if present).
- Wrap all document mutations in an immutable **Transaction History Stack (`undo()` / `redo()`)** bound to `Ctrl/Meta+Z` and `Ctrl/Meta+Shift+Z`.
- Pre-populate the initial canvas document from `02-ui-and-design-system/canvas-iframes/` (or `02-ui-and-design-system/baseline-views/`) so on first load the canvas immediately displays the rich initial site/project ready for editing!

## 4. Bidirectional Right-Side Inspector (Style, Element Settings & Interactions Tabs)
Every input in the Right Inspector must **read** computed/cascaded values from the currently selected canvas node and **write** back to the active CSS class or node style for the active breakpoint:
- **Selector & Class Cascade:** `className`, `comboClasses`, `pseudoState (:hover, :focus, :active)`
- **Layout (Display, Flexbox & CSS Grid):** `display`, `flexDirection`, `justifyContent`, `alignItems`, `flexWrap`, `gap`, `gridTemplateColumns`, `gridTemplateRows`
- **Spacing (Interactive Margin & Padding Box Model):** `marginTop`, `marginRight`, `marginBottom`, `marginLeft`, `paddingTop`, `paddingRight`, `paddingBottom`, `paddingLeft`
- **Size & Position:** `width`, `height`, `minWidth`, `maxWidth`, `minHeight`, `overflow`, `position`, `top`, `right`, `bottom`, `left`, `zIndex`
- **Typography:** `fontFamily`, `fontWeight`, `fontSize`, `lineHeight`, `color`, `textAlign`, `letterSpacing`, `textDecoration`
- **Backgrounds, Borders & Effects:** `backgroundColor`, `backgroundImage`, `borderRadius`, `borderWidth`, `borderStyle`, `borderColor`, `boxShadow`, `opacity`, `transform`, `transition`

## 5. Left-Side Drawers (Add Elements Palette, Navigator Hierarchy, Pages & Assets)
- **Add Elements Panel (`+`):** Draggable & click-to-insert Layout primitives (`Section`, `Container`, `Div Block`, `Flexbox`, `Grid`, `Columns`), Typography (`Heading`, `Paragraph`, `Text Link`, `Rich Text`), Media (`Image`, `Video`), Forms (`Form Block`, `Input`, `Button`), and Prebuilt Sections (`Navbar`, `Hero`, `Feature Grid`, `Footer`).
- **Navigator / Layers Tree:** Expandable/collapsible DOM tree with click-to-select, drag-to-reorder/reparent, visibility toggle, and element rename—staying 100% synchronized with canvas selection and bottom breadcrumb bar!
- **Pages & Code Export / Live Preview:** Multi-page switcher + **Live Preview toggle** (hides editor chrome/outlines so links, hover states, and interactions run live) + **Export Code Modal** generating clean, formatted HTML + CSS + React JSX from the live scene graph!
