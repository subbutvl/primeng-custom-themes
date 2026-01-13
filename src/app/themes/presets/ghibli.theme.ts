import { definePreset } from '@primeuix/themes';
import Aura from '@primeuix/themes/aura';

export const GhibliBorderRadius = '1rem';

export const GhibliTheme = definePreset(Aura, {
  semantic: {
    primary: {
      50: '#f0f9f4',
      100: '#dcf2e4',
      200: '#bae6ca',
      300: '#88d4a8',
      400: '#51bb7f',
      500: '#2da360',
      600: '#1e8449',
      700: '#18693c',
      800: '#155431',
      900: '#124529',
      950: '#0a2718',
    },
    borderRadius: {
      xs: GhibliBorderRadius,
      sm: GhibliBorderRadius,
      md: GhibliBorderRadius,
      lg: GhibliBorderRadius,
      xl: GhibliBorderRadius,
    },
    colorScheme: {
      light: {
        primary: {
          color: '#2da360',
          inverseColor: '#ffffff',
          hoverColor: '#1e8449',
          activeColor: '#18693c',
        },
        highlight: {
          background: '#f0f9f4',
          focusBackground: '#dcf2e4',
          color: '#2da360',
          focusColor: '#1e8449',
        },
        surface: {
          0: '#ffffff',
          50: '#fef8f0',
          100: '#fdf1e0',
          200: '#fae2bf',
          300: '#f6ce94',
          400: '#f1b066',
          500: '#ed9644',
          600: '#e37e29',
          700: '#bc6520',
          800: '#95501f',
          900: '#78431d',
          950: '#40210e',
        },
      },
      dark: {
        primary: {
          color: '#88d4a8',
          inverseColor: '#124529',
          hoverColor: '#bae6ca',
          activeColor: '#dcf2e4',
        },
        highlight: {
          background: 'rgba(136, 212, 168, .16)',
          focusBackground: 'rgba(136, 212, 168, .24)',
          color: 'rgba(220, 242, 228, .87)',
          focusColor: 'rgba(220, 242, 228, .87)',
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
