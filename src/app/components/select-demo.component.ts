import { Component, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CardModule } from 'primeng/card';
import { SelectModule } from 'primeng/select';

interface City {
  name: string;
  code: string;
}

@Component({
  selector: 'app-select-demo',
  standalone: true,
  imports: [CardModule, SelectModule, FormsModule],
  template: `
    <p-card header="Select">
      <div style="display: flex; flex-direction: column; gap: 1rem">
        <div>
          <label for="city" style="display: block; margin-bottom: 0.5rem">Select a City:</label>
          <p-select
            inputId="city"
            [options]="cities"
            [(ngModel)]="selectedCity"
            optionLabel="name"
            placeholder="Choose a city"
            [style]="{ width: '100%' }"
          />
          <p style="margin-top: 0.5rem; color: var(--p-text-muted-color)">
            Selected: {{ selectedCity()?.name || 'None' }}
          </p>
        </div>

        <div>
          <label for="country" style="display: block; margin-bottom: 0.5rem"
            >Select a Country:</label
          >
          <p-select
            inputId="country"
            [options]="countries"
            [(ngModel)]="selectedCountry"
            optionLabel="name"
            [filter]="true"
            filterPlaceholder="Search countries"
            placeholder="Choose a country"
            [style]="{ width: '100%' }"
          >
            <ng-template #item let-country>
              <div style="display: flex; align-items: center; gap: 0.5rem">
                <span>{{ country.flag }}</span>
                <span>{{ country.name }}</span>
              </div>
            </ng-template>
          </p-select>
        </div>
      </div>
    </p-card>
  `,
})
export class SelectDemoComponent {
  cities: City[] = [
    { name: 'New York', code: 'NY' },
    { name: 'Rome', code: 'RM' },
    { name: 'London', code: 'LDN' },
    { name: 'Istanbul', code: 'IST' },
    { name: 'Paris', code: 'PRS' },
  ];

  countries = [
    { name: 'United States', flag: '🇺🇸' },
    { name: 'United Kingdom', flag: '🇬🇧' },
    { name: 'France', flag: '🇫🇷' },
    { name: 'Germany', flag: '🇩🇪' },
    { name: 'Japan', flag: '🇯🇵' },
    { name: 'Canada', flag: '🇨🇦' },
  ];

  selectedCity = signal<City | null>(null);
  selectedCountry = signal<any>(null);
}
