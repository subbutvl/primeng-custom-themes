import { definePreset } from '@primeuix/themes';
import Aura from '@primeuix/themes/aura';

export const RoseBorderRadius = '0.75rem';

export const RoseTheme = definePreset(Aura, {
  semantic: {
    primary: {
      50: '{rose.50}',
      100: '{rose.100}',
      200: '{rose.200}',
      300: '{rose.300}',
      400: '{rose.400}',
      500: '{rose.500}',
      600: '{rose.600}',
      700: '{rose.700}',
      800: '{rose.800}',
      900: '{rose.900}',
      950: '{rose.950}',
    },
    borderRadius: {
      xs: RoseBorderRadius,
      sm: RoseBorderRadius,
      md: RoseBorderRadius,
      lg: RoseBorderRadius,
      xl: RoseBorderRadius,
    },
    colorScheme: {
      light: {
        surface: {
          0: '#ffffff',
          50: '{pink.50}',
          100: '{pink.100}',
          200: '{pink.200}',
          300: '{pink.300}',
          400: '{pink.400}',
          500: '{pink.500}',
          600: '{pink.600}',
          700: '{pink.700}',
          800: '{pink.800}',
          900: '{pink.900}',
          950: '{pink.950}',
        },
      },
      dark: {
        surface: {
          0: '#ffffff',
          50: '{rose.50}',
          100: '{rose.100}',
          200: '{rose.200}',
          300: '{rose.300}',
          400: '{rose.400}',
          500: '{rose.500}',
          600: '{rose.600}',
          700: '{rose.700}',
          800: '{rose.800}',
          900: '{rose.900}',
          950: '{rose.950}',
        },
      },
    },
  },
});
