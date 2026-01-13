import { Component, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CardModule } from 'primeng/card';
import { MultiSelectModule } from 'primeng/multiselect';

interface City {
  name: string;
  code: string;
}

@Component({
  selector: 'app-multiselect-demo',
  standalone: true,
  imports: [CardModule, MultiSelectModule, FormsModule],
  template: `
    <p-card header="Multi Select">
      <div style="display: flex; flex-direction: column; gap: 1rem">
        <div>
          <label for="cities" style="display: block; margin-bottom: 0.5rem"
            >Select Multiple Cities:</label
          >
          <p-multiselect
            inputId="cities"
            [options]="cities"
            [(ngModel)]="selectedCities"
            optionLabel="name"
            placeholder="Choose cities"
            [maxSelectedLabels]="3"
            [style]="{ width: '100%' }"
          />
          <p style="margin-top: 0.5rem; color: var(--p-text-muted-color)">
            Selected: {{ getSelectedCitiesText() }}
          </p>
        </div>

        <div>
          <label for="skills" style="display: block; margin-bottom: 0.5rem">Select Skills:</label>
          <p-multiselect
            inputId="skills"
            [options]="skills"
            [(ngModel)]="selectedSkills"
            placeholder="Choose your skills"
            [filter]="true"
            filterPlaceholder="Search skills"
            [style]="{ width: '100%' }"
            display="chip"
          />
        </div>
      </div>
    </p-card>
  `,
})
export class MultiSelectDemoComponent {
  cities: City[] = [
    { name: 'New York', code: 'NY' },
    { name: 'Rome', code: 'RM' },
    { name: 'London', code: 'LDN' },
    { name: 'Istanbul', code: 'IST' },
    { name: 'Paris', code: 'PRS' },
    { name: 'Tokyo', code: 'TKO' },
  ];

  skills = [
    'JavaScript',
    'TypeScript',
    'Angular',
    'React',
    'Vue',
    'Node.js',
    'Python',
    'Java',
    'C#',
    'SQL',
  ];

  selectedCities = signal<City[]>([]);
  selectedSkills = signal<string[]>([]);

  getSelectedCitiesText(): string {
    const cities = this.selectedCities();
    return cities.length > 0 ? cities.map((c) => c.name).join(', ') : 'None';
  }
}
