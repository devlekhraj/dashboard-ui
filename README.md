# Dashboard UI Kit

A standalone, custom-styled Vue 3 + Vuetify 3 component library originally designed by Devlekh. This package heavily abstracts the internal Vuetify complexity behind a clean, semantic, and highly cohesive API surface optimized exclusively for analytical dashboard layouts.

## Why this Library?
While component libraries like Vuetify offer massive API coverage, they can often lead to fragmented UI designs when used wildly across applications. This architecture locks down the core design tokens—such as unified rounded corners, muted semantic typography, soft structural shadows, and modern shadcn-style blurred overlay scrims. Every `Base*` component provided enforces UI layout standards without exposing granular visual configuration props down the tree. 

It provides you complete flexibility structurally without creating "vendor lock-in" UI code inside your primary apps.

## Key Features

- **Strict Token Design System**: Layout spacing, elevations, opacities, and borders flow directly from unified local CSS tokens in `main.scss` rather than disjointed utility classes.
- **Glassmorphism Overlay Subsystem**: Both `BaseDialog` and `BaseSidebar` implement customized "frosted glass" layered overlays.
- **Clean Component APIs**: Components behave predictably using unified `v-model` properties with intelligent local-to-Vuetify event emission and normalization (preventing type mismatches like `boolean | null`).
- **Playground Demo Included**: A fully functional sandbox shell provided out-of-the-box (`npm run dev`) to document usage, preview changes, and validate APIs independently.

## Available Base Components

### Overlays
- **`BaseDialog`**: A responsive center-screen dialog offering clean `#prepend`, `#title`, `#actions` layout standards.
- **`BaseSidebar`**: A dashboard side panel navigation drawer configured identically to a dialog interaction via `v-model`.

### Inputs
All form controls implement standard slots (like `#prepend-inner`), error states, hints, and normalized Vue v-model reactivity. 
- **`BaseTextField`**: Core input field for standard strings/numbers.
- **`BaseTextarea`**: Expanding multi-line text blocks.
- **`BaseSelect`**: Z-indexed drop-down inputs.
- **`BaseCheckbox`**, **`BaseRadio`**, **`BaseSwitch`**: Toggles and lists.

### Structural
- **`BaseButton`**: Implements flat and outline variants with automatic icon handling via `prepend-icon` and `append-icon`.
- **`BaseCard`**: Flexible surface layers providing padded `#header`, `#default`, and `#footer` blocks. Accepts `flat`, `outlined`, and explicit `elevation=0` flattening integrations.

## Architecture

This project strictly utilizes pure **Vue 3 `<script setup>`** files alongside localized **vanilla CSS and SCSS styles**. Unnecessary frameworks like Tailwind CSS or raw unabstracted Vuetify configurations are avoided explicitly in consuming components to ensure absolute predictability and simple upgrading paths in the future.

### Styling

All major styles exist inside:
`src/styles/main.scss`

Here, CSS variables are defined, such as:
- `--dui-color-primary`
- `--dui-radius-sm`
- `--dui-space-md`

Instead of relying on random `<style scoped>` values, standardizing these variables is strongly enforced throughout component styling!

## Getting Started

To explore the components:
1. `npm install`
2. `npm run dev`
3. View the `playground/App.vue` examples visually in your browser.
