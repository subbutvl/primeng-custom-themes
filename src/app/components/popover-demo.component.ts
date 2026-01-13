import { Component } from '@angular/core';
import { CardModule } from 'primeng/card';
import { ButtonModule } from 'primeng/button';
import { PopoverModule } from 'primeng/popover';

@Component({
  selector: 'app-popover-demo',
  standalone: true,
  imports: [CardModule, ButtonModule, PopoverModule],
  template: `
    <p-card header="Popover">
      <div style="display: flex; gap: 1rem; flex-wrap: wrap">
        <p-button label="Show Info" (onClick)="op.toggle($event)" />
        <p-button label="User Details" severity="secondary" (onClick)="op2.toggle($event)" />
      </div>

      <p-popover #op>
        <div style="padding: 1rem; min-width: 200px">
          <h4 style="margin-top: 0">Information</h4>
          <p>This is a popover with custom content.</p>
          <p-button label="Close" [text]="true" size="small" (onClick)="op.hide()" />
        </div>
      </p-popover>

      <p-popover #op2>
        <div style="padding: 1rem; min-width: 250px">
          <div style="display: flex; gap: 1rem; align-items: center">
            <div
              style="width: 50px; height: 50px; border-radius: 50%; background: var(--p-primary-color); display: flex; align-items: center; justify-content: center; color: white; font-size: 1.5rem"
            >
              JD
            </div>
            <div>
              <h4 style="margin: 0">John Doe</h4>
              <p style="margin: 0.25rem 0 0 0; color: var(--p-text-muted-color)">
                john.doe@example.com
              </p>
            </div>
          </div>
        </div>
      </p-popover>
    </p-card>
  `,
})
export class PopoverDemoComponent {}
