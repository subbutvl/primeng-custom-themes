import { definePreset } from '@primeuix/themes';
import Aura from '@primeuix/themes/aura';

export const OkChillerBorderRadius = '0.5rem';

export const OkChillerTheme = definePreset(Aura, {
  semantic: {
    primary: {
      50: '#fef1f0',
      100: '#fde3e0',
      200: '#fac7c0',
      300: '#f7a8a0',
      400: '#f08a80',
      500: '#e32726',
      600: '#c81f1f',
      700: '#a91919',
      800: '#8a1313',
      900: '#6b0d0d',
      950: '#4c0707',
    },
    secondary: {
      50: '#e0f8ff',
      100: '#b3ecff',
      200: '#80e1ff',
      300: '#4dd6ff',
      400: '#1acbff',
      500: '#00aeef',
      600: '#0093d1',
      700: '#0078b3',
      800: '#005d95',
      900: '#004277',
      950: '#002759',
    },
    borderRadius: {
      xs: OkChillerBorderRadius,
      sm: OkChillerBorderRadius,
      md: OkChillerBorderRadius,
      lg: OkChillerBorderRadius,
      xl: OkChillerBorderRadius,
    },
    colorScheme: {
      light: {
        primary: {
          color: '#e32726',
          inverseColor: '#ffffff',
          hoverColor: '#c81f1f',
          activeColor: '#a91919',
        },
        secondary: {
          color: '#00aeef',
          inverseColor: '#ffffff',
          hoverColor: '#0093d1',
          activeColor: '#0078b3',
        },
        highlight: {
          background: '#fef1f0',
          focusBackground: '#fde3e0',
          color: '#e32726',
          focusColor: '#c81f1f',
        },
        surface: {
          0: '#ffffff',
          50: '#f8fafc',
          100: '#f1f5f9',
          200: '#e2e8f0',
          300: '#cbd5e1',
          400: '#94a3b8',
          500: '#64748b',
          600: '#475569',
          700: '#334155',
          800: '#1e293b',
          900: '#0f172a',
          950: '#020617',
        },
      },
      dark: {
        primary: {
          color: '#ff6b63',
          inverseColor: '#4c0707',
          hoverColor: '#ff8a83',
          activeColor: '#ffa9a3',
        },
        secondary: {
          color: '#4dd6ff',
          inverseColor: '#002759',
          hoverColor: '#80e1ff',
          activeColor: '#b3ecff',
        },
        highlight: {
          background: 'rgba(227, 39, 38, .16)',
          focusBackground: 'rgba(227, 39, 38, .24)',
          color: 'rgba(255, 255, 255, .87)',
          focusColor: 'rgba(255, 255, 255, .87)',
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
