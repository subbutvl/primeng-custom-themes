import { definePreset } from '@primeuix/themes';
import Aura from '@primeuix/themes/aura';

export const DCBorderRadius = '0.25rem';

export const DCTheme = definePreset(Aura, {
  semantic: {
    primary: {
      50: '#eff6ff',
      100: '#dbeafe',
      200: '#bfdbfe',
      300: '#93c5fd',
      400: '#60a5fa',
      500: '#3b82f6',
      600: '#2563eb',
      700: '#1d4ed8',
      800: '#1e40af',
      900: '#1e3a8a',
      950: '#172554',
    },
    borderRadius: {
      xs: DCBorderRadius,
      sm: DCBorderRadius,
      md: DCBorderRadius,
      lg: DCBorderRadius,
      xl: DCBorderRadius,
    },
    colorScheme: {
      light: {
        primary: {
          color: '#1d4ed8',
          inverseColor: '#eff6ff',
          hoverColor: '#1e40af',
          activeColor: '#1e3a8a',
        },
        highlight: {
          background: '#eff6ff',
          focusBackground: '#dbeafe',
          color: '#1d4ed8',
          focusColor: '#1e40af',
        },
        surface: {
          0: '#ffffff',
          50: '#f5f5f5',
          100: '#ebebeb',
          200: '#d7d7d7',
          300: '#c3c3c3',
          400: '#afafaf',
          500: '#9b9b9b',
          600: '#6d6d6d',
          700: '#4f4f4f',
          800: '#313131',
          900: '#1a1a1a',
          950: '#0d0d0d',
        },
      },
      dark: {
        primary: {
          color: '#60a5fa',
          inverseColor: '#172554',
          hoverColor: '#93c5fd',
          activeColor: '#dbeafe',
        },
        highlight: {
          background: 'rgba(96, 165, 250, .16)',
          focusBackground: 'rgba(96, 165, 250, .24)',
          color: 'rgba(239, 246, 255, .87)',
          focusColor: 'rgba(239, 246, 255, .87)',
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
