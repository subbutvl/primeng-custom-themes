import { Component, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CardModule } from 'primeng/card';
import { ToggleButtonModule } from 'primeng/togglebutton';

@Component({
  selector: 'app-togglebutton-demo',
  standalone: true,
  imports: [CardModule, ToggleButtonModule, FormsModule],
  template: `
    <p-card header="Toggle Button">
      <div style="display: flex; flex-direction: column; gap: 1rem">
        <div>
          <label style="display: block; margin-bottom: 0.5rem">Basic Toggle:</label>
          <p-togglebutton
            [(ngModel)]="checked"
            onLabel="On"
            offLabel="Off"
            onIcon="pi pi-check"
            offIcon="pi pi-times"
          />
          <p style="margin-top: 0.5rem; color: var(--p-text-muted-color)">
            Status: {{ checked() ? 'On' : 'Off' }}
          </p>
        </div>

        <div>
          <label style="display: block; margin-bottom: 0.5rem">Custom Icons:</label>
          <p-togglebutton
            [(ngModel)]="darkMode"
            onLabel="Dark Mode"
            offLabel="Light Mode"
            onIcon="pi pi-moon"
            offIcon="pi pi-sun"
          />
        </div>
      </div>
    </p-card>
  `,
})
export class ToggleButtonDemoComponent {
  checked = signal(false);
  darkMode = signal(false);
}
