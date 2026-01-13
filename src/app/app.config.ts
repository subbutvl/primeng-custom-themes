import { ApplicationConfig, provideBrowserGlobalErrorListeners } from '@angular/core';
import { provideRouter } from '@angular/router';
import { providePrimeNG } from 'primeng/config';
import { routes } from './app.routes';

// Import all custom themes (from split presets)
import {
  OceanTheme,
  SunsetTheme,
  ForestTheme,
  PurpleDreamTheme,
  NoirTheme,
  RoseTheme,
  GhibliTheme,
  MarvelTheme,
  DCTheme,
  MicrosoftFluentTheme,
  GoogleMaterialTheme,
  AppleGlassTheme,
  OkChillerTheme,
} from './themes';

export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideRouter(routes),
    providePrimeNG({
      theme: {
        preset: OceanTheme, // Default theme
        options: {
          darkModeSelector: '.app-dark',
        },
      },
    }),
  ],
};

// Available custom themes
export const availableThemes = [
  { name: 'Ocean', preset: OceanTheme, description: 'Cool blue ocean vibes' },
  { name: 'Sunset', preset: SunsetTheme, description: 'Warm orange sunset' },
  { name: 'Forest', preset: ForestTheme, description: 'Fresh green nature' },
  { name: 'Purple Dream', preset: PurpleDreamTheme, description: 'Dreamy purple tones' },
  { name: 'Noir', preset: NoirTheme, description: 'Black & white minimalist' },
  { name: 'Rose Garden', preset: RoseTheme, description: 'Soft pink romance' },
  { name: 'Ghibli', preset: GhibliTheme, description: 'Whimsical earthy Studio Ghibli vibes' },
  { name: 'Marvel', preset: MarvelTheme, description: 'Bold red and gold superhero style' },
  { name: 'DC', preset: DCTheme, description: 'Dark blue comic universe aesthetic' },
  {
    name: 'Microsoft Fluent',
    preset: MicrosoftFluentTheme,
    description: 'Clean modern blue design',
  },
  {
    name: 'Google Material',
    preset: GoogleMaterialTheme,
    description: 'Vibrant Material Design colors',
  },
  { name: 'Apple Glass', preset: AppleGlassTheme, description: 'Frosted glass minimalist style' },
  { name: 'OK Chiller', preset: OkChillerTheme, description: 'Cool red and blue modern theme' },
];
