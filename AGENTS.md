# Dashboard UI Package Rules

- This repository is a standalone Vue 3 + Vuetify 3 dashboard UI library.
- Do not add PHP or Laravel-specific files.
- Public components must not expose raw Vuetify APIs directly.
- Use Base* naming for reusable primitives.
- Use Dashboard* naming for dashboard-specific components.
- Keep props consistent across components.
- Centralize tokens for color, spacing, radius, typography, and elevation.
- Avoid app-specific business logic.
- Keep playground code separate from library code.