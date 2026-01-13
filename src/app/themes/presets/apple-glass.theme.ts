import { definePreset } from '@primeuix/themes';
import Aura from '@primeuix/themes/aura';

export const AppleGlassBorderRadius = '0.75rem';

export const AppleGlassTheme = definePreset(Aura, {
  semantic: {
    primary: {
      50: 'rgba(255, 255, 255, 0.8)',
      100: 'rgba(255, 255, 255, 0.7)',
      200: 'rgba(255, 255, 255, 0.6)',
      300: 'rgba(255, 255, 255, 0.5)',
      400: 'rgba(255, 255, 255, 0.4)',
      500: 'rgba(255, 255, 255, 0.35)',
      600: 'rgba(255, 255, 255, 0.3)',
      700: 'rgba(255, 255, 255, 0.25)',
      800: 'rgba(255, 255, 255, 0.2)',
      900: 'rgba(255, 255, 255, 0.15)',
      950: 'rgba(255, 255, 255, 0.1)',
    },
    borderRadius: {
      xs: AppleGlassBorderRadius,
      sm: AppleGlassBorderRadius,
      md: AppleGlassBorderRadius,
      lg: AppleGlassBorderRadius,
      xl: AppleGlassBorderRadius,
    },
    colorScheme: {
      light: {
        primary: {
          color: 'rgba(0, 122, 255, 0.88)',
          inverseColor: 'rgba(255, 255, 255, 0.92)',
          hoverColor: 'rgba(0, 122, 255, 0.96)',
          activeColor: 'rgba(0, 122, 255, 1)',
        },
        highlight: {
          background: 'rgba(255, 255, 255, 0.42)',
          focusBackground: 'rgba(255, 255, 255, 0.5)',
          color: 'rgba(0, 0, 0, 0.72)',
          focusColor: 'rgba(0, 0, 0, 0.88)',
        },
        surface: {
          0: 'rgba(255, 255, 255, 0.8)',
          50: 'rgba(255, 255, 255, 0.74)',
          100: 'rgba(255, 255, 255, 0.68)',
          200: 'rgba(255, 255, 255, 0.6)',
          300: 'rgba(255, 255, 255, 0.48)',
          400: 'rgba(255, 255, 255, 0.36)',
          500: 'rgba(255, 255, 255, 0.28)',
          600: 'rgba(255, 255, 255, 0.22)',
          700: 'rgba(255, 255, 255, 0.18)',
          800: 'rgba(255, 255, 255, 0.14)',
          900: 'rgba(255, 255, 255, 0.1)',
          950: 'rgba(255, 255, 255, 0.06)',
        },
      },
      dark: {
        primary: {
          color: 'rgba(90, 200, 250, 0.9)',
          inverseColor: 'rgba(0, 0, 0, 0.72)',
          hoverColor: 'rgba(90, 200, 250, 1)',
          activeColor: 'rgba(128, 214, 255, 1)',
        },
        highlight: {
          background: 'rgba(255, 255, 255, 0.14)',
          focusBackground: 'rgba(255, 255, 255, 0.2)',
          color: 'rgba(255, 255, 255, 0.92)',
          focusColor: 'rgba(255, 255, 255, 0.96)',
        },
        surface: {
          0: 'rgba(255, 255, 255, 0.72)',
          50: 'rgba(255, 255, 255, 0.14)',
          100: 'rgba(255, 255, 255, 0.12)',
          200: 'rgba(255, 255, 255, 0.1)',
          300: 'rgba(255, 255, 255, 0.08)',
          400: 'rgba(255, 255, 255, 0.07)',
          500: 'rgba(255, 255, 255, 0.06)',
          600: 'rgba(255, 255, 255, 0.05)',
          700: 'rgba(255, 255, 255, 0.045)',
          800: 'rgba(255, 255, 255, 0.04)',
          900: 'rgba(255, 255, 255, 0.035)',
          950: 'rgba(255, 255, 255, 0.03)',
        },
      },
    },
  },
});
