import { definePreset } from '@primeuix/themes';
import Aura from '@primeuix/themes/aura';

export const MarvelBorderRadius = '0.5rem';

export const MarvelTheme = definePreset(Aura, {
  semantic: {
    primary: {
      50: '#fef2f2',
      100: '#fee2e2',
      200: '#fecaca',
      300: '#fca5a5',
      400: '#f87171',
      500: '#ef4444',
      600: '#dc2626',
      700: '#b91c1c',
      800: '#991b1b',
      900: '#7f1d1d',
      950: '#450a0a',
    },
    borderRadius: {
      xs: MarvelBorderRadius,
      sm: MarvelBorderRadius,
      md: MarvelBorderRadius,
      lg: MarvelBorderRadius,
      xl: MarvelBorderRadius,
    },
    colorScheme: {
      light: {
        primary: {
          color: '#dc2626',
          inverseColor: '#fef2f2',
          hoverColor: '#b91c1c',
          activeColor: '#991b1b',
        },
        highlight: {
          background: '#fef2f2',
          focusBackground: '#fee2e2',
          color: '#dc2626',
          focusColor: '#b91c1c',
        },
        surface: {
          0: '#ffffff',
          50: '#f9f5f0',
          100: '#f3ebe0',
          200: '#e7d7c1',
          300: '#dbc3a2',
          400: '#cfaf83',
          500: '#c49b64',
          600: '#a87c45',
          700: '#8c6436',
          800: '#704c2a',
          900: '#54381f',
          950: '#3a2610',
        },
      },
      dark: {
        primary: {
          color: '#fca5a5',
          inverseColor: '#450a0a',
          hoverColor: '#fecaca',
          activeColor: '#fee2e2',
        },
        highlight: {
          background: 'rgba(252, 165, 165, .16)',
          focusBackground: 'rgba(252, 165, 165, .24)',
          color: 'rgba(254, 242, 242, .87)',
          focusColor: 'rgba(254, 242, 242, .87)',
        },
        surface: {
          0: '#ffffff',
          50: '#09090b',
          100: '#18181b',
          200: '#27272a',
          300: '#3f3f46',
          400: '#52525b',
          500: '#71717a',
          600: '#a1a1aa',
          700: '#d4d4d8',
          800: '#e4e4e7',
          900: '#f4f4f5',
          950: '#fafafa',
        },
      },
    },
  },
});
