import { definePreset } from '@primeuix/themes';
import Aura from '@primeuix/themes/aura';

export const PurpleDreamBorderRadius = '0.75rem';

export const PurpleDreamTheme = definePreset(Aura, {
  semantic: {
    primary: {
      50: '{purple.50}',
      100: '{purple.100}',
      200: '{purple.200}',
      300: '{purple.300}',
      400: '{purple.400}',
      500: '{purple.500}',
      600: '{purple.600}',
      700: '{purple.700}',
      800: '{purple.800}',
      900: '{purple.900}',
      950: '{purple.950}',
    },
    borderRadius: {
      xs: PurpleDreamBorderRadius,
      sm: PurpleDreamBorderRadius,
      md: PurpleDreamBorderRadius,
      lg: PurpleDreamBorderRadius,
      xl: PurpleDreamBorderRadius,
    },
    colorScheme: {
      light: {
        surface: {
          0: '#ffffff',
          50: '{violet.50}',
          100: '{violet.100}',
          200: '{violet.200}',
          300: '{violet.300}',
          400: '{violet.400}',
          500: '{violet.500}',
          600: '{violet.600}',
          700: '{violet.700}',
          800: '{violet.800}',
          900: '{violet.900}',
          950: '{violet.950}',
        },
      },
      dark: {
        surface: {
          0: '#ffffff',
          50: '{fuchsia.50}',
          100: '{fuchsia.100}',
          200: '{fuchsia.200}',
          300: '{fuchsia.300}',
          400: '{fuchsia.400}',
          500: '{fuchsia.500}',
          600: '{fuchsia.600}',
          700: '{fuchsia.700}',
          800: '{fuchsia.800}',
          900: '{fuchsia.900}',
          950: '{fuchsia.950}',
        },
      },
    },
  },
});
