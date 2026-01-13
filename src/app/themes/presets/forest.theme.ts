import { definePreset } from '@primeuix/themes';
import Aura from '@primeuix/themes/aura';

export const ForestBorderRadius = '0.75rem';

export const ForestTheme = definePreset(Aura, {
  semantic: {
    primary: {
      50: '{green.50}',
      100: '{green.100}',
      200: '{green.200}',
      300: '{green.300}',
      400: '{green.400}',
      500: '{green.500}',
      600: '{green.600}',
      700: '{green.700}',
      800: '{green.800}',
      900: '{green.900}',
      950: '{green.950}',
    },
    borderRadius: {
      xs: ForestBorderRadius,
      sm: ForestBorderRadius,
      md: ForestBorderRadius,
      lg: ForestBorderRadius,
      xl: ForestBorderRadius,
    },
    colorScheme: {
      light: {
        surface: {
          0: '#ffffff',
          50: '{emerald.50}',
          100: '{emerald.100}',
          200: '{emerald.200}',
          300: '{emerald.300}',
          400: '{emerald.400}',
          500: '{emerald.500}',
          600: '{emerald.600}',
          700: '{emerald.700}',
          800: '{emerald.800}',
          900: '{emerald.900}',
          950: '{emerald.950}',
        },
      },
      dark: {
        surface: {
          0: '#ffffff',
          50: '{teal.50}',
          100: '{teal.100}',
          200: '{teal.200}',
          300: '{teal.300}',
          400: '{teal.400}',
          500: '{teal.500}',
          600: '{teal.600}',
          700: '{teal.700}',
          800: '{teal.800}',
          900: '{teal.900}',
          950: '{teal.950}',
        },
      },
    },
  },
});
