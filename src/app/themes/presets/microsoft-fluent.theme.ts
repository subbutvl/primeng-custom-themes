import { definePreset } from '@primeuix/themes';
import Aura from '@primeuix/themes/aura';

export const MicrosoftFluentBorderRadius = '0.125rem';

export const MicrosoftFluentTheme = definePreset(Aura, {
  semantic: {
    primary: {
      50: '#f0f4f8',
      100: '#e1e8f0',
      200: '#c3d1e1',
      300: '#a5bad2',
      400: '#87a3c3',
      500: '#0078d4',
      600: '#106ebe',
      700: '#005a9e',
      800: '#004578',
      900: '#003d5c',
      950: '#002340',
    },
    borderRadius: {
      xs: MicrosoftFluentBorderRadius,
      sm: MicrosoftFluentBorderRadius,
      md: MicrosoftFluentBorderRadius,
      lg: MicrosoftFluentBorderRadius,
      xl: MicrosoftFluentBorderRadius,
    },
    colorScheme: {
      light: {
        primary: {
          color: '#0078d4',
          inverseColor: '#ffffff',
          hoverColor: '#106ebe',
          activeColor: '#005a9e',
        },
        highlight: {
          background: '#f0f4f8',
          focusBackground: '#e1e8f0',
          color: '#0078d4',
          focusColor: '#106ebe',
        },
        surface: {
          0: '#ffffff',
          50: '#f9f9f9',
          100: '#f3f3f3',
          200: '#e6e6e6',
          300: '#d9d9d9',
          400: '#cccccc',
          500: '#b3b3b3',
          600: '#999999',
          700: '#808080',
          800: '#404040',
          900: '#262626',
          950: '#0d0d0d',
        },
      },
      dark: {
        primary: {
          color: '#40b4e5',
          inverseColor: '#002340',
          hoverColor: '#60c4ef',
          activeColor: '#a4d6f7',
        },
        highlight: {
          background: 'rgba(64, 180, 229, .16)',
          focusBackground: 'rgba(64, 180, 229, .24)',
          color: 'rgba(240, 244, 248, .87)',
          focusColor: 'rgba(240, 244, 248, .87)',
        },
        surface: {
          0: '#ffffff',
          50: '#11100f',
          100: '#21201f',
          200: '#323130',
          300: '#3f3e3d',
          400: '#484644',
          500: '#5b5a59',
          600: '#797775',
          700: '#9a9997',
          800: '#c8c6c4',
          900: '#f3f2f1',
          950: '#ffffff',
        },
      },
    },
  },
});
