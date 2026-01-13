import { Component, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RadioButtonModule } from 'primeng/radiobutton';
import { CardModule } from 'primeng/card';

@Component({
  selector: 'app-radio-demo',
  standalone: true,
  imports: [RadioButtonModule, FormsModule, CardModule],
  template: `
    <p-card header="Radio Button">
      <div style="display: flex; flex-direction: column; gap: 0.5rem">
        <label>Choose a subscription:</label>
        <div style="display: flex; align-items: center; gap: 0.5rem">
          <p-radiobutton [(ngModel)]="selectedPlan" name="plan" value="Basic" inputId="basic" />
          <label for="basic">Basic - $9.99/month</label>
        </div>
        <div style="display: flex; align-items: center; gap: 0.5rem">
          <p-radiobutton [(ngModel)]="selectedPlan" name="plan" value="Pro" inputId="pro" />
          <label for="pro">Pro - $19.99/month</label>
        </div>
        <div style="display: flex; align-items: center; gap: 0.5rem">
          <p-radiobutton
            [(ngModel)]="selectedPlan"
            name="plan"
            value="Enterprise"
            inputId="enterprise"
          />
          <label for="enterprise">Enterprise - $49.99/month</label>
        </div>
        <p style="margin-top: 0.5rem; color: var(--p-text-muted-color)">
          Selected: {{ selectedPlan() || 'None' }}
        </p>
      </div>
    </p-card>
  `,
})
export class RadioDemoComponent {
  selectedPlan = signal<string>('Basic');
}
