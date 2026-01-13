import { Component, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CardModule } from 'primeng/card';
import { ToggleSwitchModule } from 'primeng/toggleswitch';

@Component({
  selector: 'app-toggleswitch-demo',
  standalone: true,
  imports: [CardModule, ToggleSwitchModule, FormsModule],
  template: `
    <p-card header="Toggle Switch">
      <div style="display: flex; flex-direction: column; gap: 1rem">
        <div style="display: flex; align-items: center; gap: 0.5rem">
          <p-toggleswitch [(ngModel)]="notifications" inputId="notifications" />
          <label for="notifications">Enable Notifications</label>
        </div>

        <div style="display: flex; align-items: center; gap: 0.5rem">
          <p-toggleswitch [(ngModel)]="autoSave" inputId="autoSave" />
          <label for="autoSave">Auto Save</label>
        </div>

        <div style="display: flex; align-items: center; gap: 0.5rem">
          <p-toggleswitch [(ngModel)]="darkTheme" inputId="darkTheme" />
          <label for="darkTheme">Dark Theme</label>
        </div>

        <div
          style="margin-top: 1rem; padding: 1rem; background: var(--p-surface-50); border-radius: 0.5rem"
        >
          <h4 style="margin-top: 0">Settings Summary:</h4>
          <ul style="margin: 0; padding-left: 1.5rem">
            <li>Notifications: {{ notifications() ? 'Enabled' : 'Disabled' }}</li>
            <li>Auto Save: {{ autoSave() ? 'Enabled' : 'Disabled' }}</li>
            <li>Dark Theme: {{ darkTheme() ? 'Enabled' : 'Disabled' }}</li>
          </ul>
        </div>
      </div>
    </p-card>
  `,
})
export class ToggleSwitchDemoComponent {
  notifications = signal(true);
  autoSave = signal(false);
  darkTheme = signal(false);
}
