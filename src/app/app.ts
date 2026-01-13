import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { ButtonModule } from 'primeng/button';
import { SelectModule } from 'primeng/select';
import { SliderModule } from 'primeng/slider';
import { usePreset, updatePreset } from '@primeuix/themes';
import { availableThemes } from './app.config';
import { themesBorderRadiusConfig } from './themes';

// Import all demo components
import { CheckboxDemoComponent } from './components/checkbox-demo.component';
import { RadioDemoComponent } from './components/radio-demo.component';
import { CardDemoComponent } from './components/card-demo.component';
import { TabsDemoComponent } from './components/tabs-demo.component';
import { ConfirmDialogDemoComponent } from './components/confirmdialog-demo.component';
import { ConfirmPopupDemoComponent } from './components/confirmpopup-demo.component';
import { PopoverDemoComponent } from './components/popover-demo.component';
import { TooltipDemoComponent } from './components/tooltip-demo.component';
import { StepperDemoComponent } from './components/stepper-demo.component';
import { UploadDemoComponent } from './components/upload-demo.component';
import { DrawerDemoComponent } from './components/drawer-demo.component';
import { TableDemoComponent } from './components/table-demo.component';
import { TimelineDemoComponent } from './components/timeline-demo.component';
import { OrderListDemoComponent } from './components/orderlist-demo.component';
import { OrgChartDemoComponent } from './components/orgchart-demo.component';
import { PaginatorDemoComponent } from './components/paginator-demo.component';
import { SelectDemoComponent } from './components/select-demo.component';
import { MultiSelectDemoComponent } from './components/multiselect-demo.component';
import { AutoCompleteDemoComponent } from './components/autocomplete-demo.component';
import { ToggleButtonDemoComponent } from './components/togglebutton-demo.component';
import { ToggleSwitchDemoComponent } from './components/toggleswitch-demo.component';
import { SliderDemoComponent } from './components/slider-demo.component';
import { FormControlsDemoComponent } from './components/form-controls-demo.component';

@Component({
  selector: 'app-root',
  imports: [
    ButtonModule,
    SelectModule,
    SliderModule,
    FormsModule,
    CheckboxDemoComponent,
    RadioDemoComponent,
    CardDemoComponent,
    TabsDemoComponent,
    ConfirmDialogDemoComponent,
    ConfirmPopupDemoComponent,
    PopoverDemoComponent,
    TooltipDemoComponent,
    StepperDemoComponent,
    UploadDemoComponent,
    DrawerDemoComponent,
    TableDemoComponent,
    TimelineDemoComponent,
    OrderListDemoComponent,
    OrgChartDemoComponent,
    PaginatorDemoComponent,
    SelectDemoComponent,
    MultiSelectDemoComponent,
    AutoCompleteDemoComponent,
    ToggleButtonDemoComponent,
    ToggleSwitchDemoComponent,
    SliderDemoComponent,
    FormControlsDemoComponent,
  ],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {
  themes = availableThemes;
  selectedTheme = signal(availableThemes[0]);
  isDarkMode = signal(false);
  borderRadius = signal(0.5);

  onThemeChange(event: any) {
    const theme = event.value;
    this.selectedTheme.set(theme);
    usePreset(theme.preset);
    // Reset border radius to theme default when changing themes
    const themeName = this.getThemeKeyName(theme.name);
    this.updateBorderRadiusFromTheme(themeName);
  }

  toggleDarkMode() {
    this.isDarkMode.update((value) => !value);
    const htmlElement = document.querySelector('html');
    if (this.isDarkMode()) {
      htmlElement?.classList.add('app-dark');
    } else {
      htmlElement?.classList.remove('app-dark');
    }
  }

  onBorderRadiusChange(event: any) {
    const radius = event;
    this.borderRadius.set(radius);
    this.applyBorderRadius(radius);
  }

  private applyBorderRadius(radiusInRem: number) {
    const radiusValue = `${radiusInRem}rem`;
    updatePreset({
      semantic: {
        borderRadius: {
          xs: radiusValue,
          sm: radiusValue,
          md: radiusValue,
          lg: radiusValue,
          xl: radiusValue,
        },
      },
    });
  }

  private updateBorderRadiusFromTheme(themeName: string) {
    const config = themesBorderRadiusConfig as any;
    const defaultRadius = config[themeName] || '0.5rem';
    const radiusInRem = parseFloat(defaultRadius);
    this.borderRadius.set(radiusInRem);
    this.applyBorderRadius(radiusInRem);
  }

  private getThemeKeyName(displayName: string): string {
    const nameMap: { [key: string]: string } = {
      Ocean: 'ocean',
      Sunset: 'sunset',
      Forest: 'forest',
      'Purple Dream': 'purpleDream',
      Noir: 'noir',
      'Rose Garden': 'rose',
      Ghibli: 'ghibli',
      Marvel: 'marvel',
      DC: 'dc',
      'Microsoft Fluent': 'microsoftFluent',
      'Google Material': 'googleMaterial',
      'Apple Glass': 'appleGlass',
      'OK Chiller': 'okChiller',
    };
    return nameMap[displayName] || 'ocean';
  }
}
