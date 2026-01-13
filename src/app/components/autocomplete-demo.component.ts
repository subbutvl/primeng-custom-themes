import { Component, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CardModule } from 'primeng/card';
import { AutoCompleteModule } from 'primeng/autocomplete';

interface Country {
  name: string;
  code: string;
}

@Component({
  selector: 'app-autocomplete-demo',
  standalone: true,
  imports: [CardModule, AutoCompleteModule, FormsModule],
  template: `
    <p-card header="AutoComplete">
      <div style="display: flex; flex-direction: column; gap: 1rem">
        <div>
          <label for="country-simple" style="display: block; margin-bottom: 0.5rem"
            >Search Country:</label
          >
          <p-autocomplete
            inputId="country-simple"
            [(ngModel)]="selectedCountry"
            [suggestions]="filteredCountries()"
            (completeMethod)="filterCountry($event)"
            placeholder="Type to search"
            [style]="{ width: '100%' }"
          />
        </div>

        <div>
          <label for="country-obj" style="display: block; margin-bottom: 0.5rem"
            >Search Country (Object):</label
          >
          <p-autocomplete
            inputId="country-obj"
            [(ngModel)]="selectedCountryObj"
            [suggestions]="filteredCountryObjects()"
            (completeMethod)="filterCountryObject($event)"
            field="name"
            placeholder="Type to search"
            [style]="{ width: '100%' }"
          >
            <ng-template let-country #item>
              <div style="display: flex; align-items: center; gap: 0.5rem">
                <span>{{ country.code }}</span>
                <span>{{ country.name }}</span>
              </div>
            </ng-template>
          </p-autocomplete>
        </div>

        <div>
          <label for="multi" style="display: block; margin-bottom: 0.5rem"
            >Multiple Selection:</label
          >
          <p-autocomplete
            inputId="multi"
            [(ngModel)]="selectedCountries"
            [suggestions]="filteredCountries()"
            (completeMethod)="filterCountry($event)"
            [multiple]="true"
            placeholder="Type to search multiple"
            [style]="{ width: '100%' }"
          />
        </div>
      </div>
    </p-card>
  `,
})
export class AutoCompleteDemoComponent {
  countries = [
    'United States',
    'United Kingdom',
    'France',
    'Germany',
    'Japan',
    'Canada',
    'Australia',
    'Brazil',
    'India',
    'China',
  ];

  countryObjects: Country[] = [
    { name: 'United States', code: '🇺🇸' },
    { name: 'United Kingdom', code: '🇬🇧' },
    { name: 'France', code: '🇫🇷' },
    { name: 'Germany', code: '🇩🇪' },
    { name: 'Japan', code: '🇯🇵' },
    { name: 'Canada', code: '🇨🇦' },
  ];

  selectedCountry = signal<string>('');
  selectedCountryObj = signal<Country | null>(null);
  selectedCountries = signal<string[]>([]);
  filteredCountries = signal<string[]>([]);
  filteredCountryObjects = signal<Country[]>([]);

  filterCountry(event: any) {
    const filtered: string[] = [];
    const query = event.query;

    for (let i = 0; i < this.countries.length; i++) {
      const country = this.countries[i];
      if (country.toLowerCase().indexOf(query.toLowerCase()) === 0) {
        filtered.push(country);
      }
    }

    this.filteredCountries.set(filtered);
  }

  filterCountryObject(event: any) {
    const filtered: Country[] = [];
    const query = event.query;

    for (let i = 0; i < this.countryObjects.length; i++) {
      const country = this.countryObjects[i];
      if (country.name.toLowerCase().indexOf(query.toLowerCase()) === 0) {
        filtered.push(country);
      }
    }

    this.filteredCountryObjects.set(filtered);
  }
}
