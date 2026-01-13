import { definePreset } from '@primeuix/themes';
import Aura from '@primeuix/themes/aura';

export const GoogleMaterialBorderRadius = '0.25rem';

export const GoogleMaterialTheme = definePreset(Aura, {
  semantic: {
    primary: {
      50: '#e8f0fe',
      100: '#d2e3fc',
      200: '#a8c7fa',
      300: '#7ba3f5',
      400: '#4b83f1',
      500: '#1a73e8',
      600: '#1765c4',
      700: '#13539b',
      800: '#0f427a',
      900: '#0b3160',
      950: '#062042',
    },
    borderRadius: {
      xs: GoogleMaterialBorderRadius,
      sm: GoogleMaterialBorderRadius,
      md: GoogleMaterialBorderRadius,
      lg: GoogleMaterialBorderRadius,
      xl: GoogleMaterialBorderRadius,
    },
    colorScheme: {
      light: {
        primary: {
          color: '#1a73e8',
          inverseColor: '#ffffff',
          hoverColor: '#1765c4',
          activeColor: '#13539b',
        },
        highlight: {
          background: '#e8f0fe',
          focusBackground: '#d2e3fc',
          color: '#1a73e8',
          focusColor: '#1765c4',
        },
        surface: {
          0: '#ffffff',
          50: '#f7f7f7',
          100: '#efefef',
          200: '#e6e6e6',
          300: '#dcdcdc',
          400: '#d2d2d2',
          500: '#bdbdbd',
          600: '#a8a8a8',
          700: '#7a7a7a',
          800: '#4d4d4d',
          900: '#2a2a2a',
          950: '#1a1a1a',
        },
      },
      dark: {
        primary: {
          color: '#8ab4f8',
          inverseColor: '#062042',
          hoverColor: '#a6c7ff',
          activeColor: '#c3d8ff',
        },
        highlight: {
          background: 'rgba(138, 180, 248, .16)',
          focusBackground: 'rgba(138, 180, 248, .24)',
          color: 'rgba(232, 240, 254, .92)',
          focusColor: 'rgba(232, 240, 254, .92)',
        },
        surface: {
          0: '#ffffff',
          50: '#121212',
          100: '#1e1e1e',
          200: '#242424',
          300: '#2c2c2c',
          400: '#333333',
          500: '#424242',
          600: '#616161',
          700: '#757575',
          800: '#9e9e9e',
          900: '#e0e0e0',
          950: '#ffffff',
        },
      },
    },
  },
});
