import type { ThemeDefinition } from 'vuetify'
import { colors, radius } from '../tokens'

export const dashboardLightTheme: ThemeDefinition = {
  dark: false,
  colors: {
    primary: colors.primary,
    secondary: colors.secondary,
    success: colors.success,
    warning: colors.warning,
    error: colors.error,
    info: colors.info,
    background: colors.background,
    surface: colors.surface,
    'surface-variant': colors.surfaceMuted,
    'on-surface': colors.onSurface,
    outline: colors.border,
  },
  variables: {
    'border-radius-root': radius.md,
  },
}
