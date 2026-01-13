import { Component, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CheckboxModule } from 'primeng/checkbox';
import { CardModule } from 'primeng/card';

@Component({
  selector: 'app-checkbox-demo',
  standalone: true,
  imports: [CheckboxModule, FormsModule, CardModule],
  template: `
    <p-card header="Checkbox">
      <div style="display: flex; flex-direction: column; gap: 1rem">
        <div style="display: flex; align-items: center; gap: 0.5rem">
          <p-checkbox [(ngModel)]="checked" [binary]="true" inputId="cb1" />
          <label for="cb1">Accept Terms</label>
        </div>

        <div style="display: flex; flex-direction: column; gap: 0.5rem">
          <label>Select Cities:</label>
          <div style="display: flex; align-items: center; gap: 0.5rem">
            <p-checkbox [(ngModel)]="selectedCities" name="city" value="New York" inputId="ny" />
            <label for="ny">New York</label>
          </div>
          <div style="display: flex; align-items: center; gap: 0.5rem">
            <p-checkbox
              [(ngModel)]="selectedCities"
              name="city"
              value="San Francisco"
              inputId="sf"
            />
            <label for="sf">San Francisco</label>
          </div>
          <div style="display: flex; align-items: center; gap: 0.5rem">
            <p-checkbox [(ngModel)]="selectedCities" name="city" value="Los Angeles" inputId="la" />
            <label for="la">Los Angeles</label>
          </div>
          <p style="margin-top: 0.5rem; color: var(--p-text-muted-color)">
            Selected: {{ selectedCities().join(', ') || 'None' }}
          </p>
        </div>
      </div>
    </p-card>
  `,
})
export class CheckboxDemoComponent {
  checked = signal(false);
  selectedCities = signal<string[]>([]);
}
