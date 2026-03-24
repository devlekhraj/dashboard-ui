export const typography = {
  fontFamily: '"Poppins", "Inter", "SF Pro Display", "Segoe UI", system-ui, -apple-system, sans-serif',
  weights: {
    regular: 400,
    medium: 500,
    semibold: 600,
    bold: 700,
  },
  sizes: {
    xs: '12px',
    sm: '14px',
    md: '16px',
    lg: '18px',
    xl: '24px',
  },
  lineHeights: {
    tight: 1.2,
    snug: 1.35,
    relaxed: 1.5,
  },
}

export type TypographySize = keyof typeof typography.sizes
