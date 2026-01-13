import { Component } from '@angular/core';
import { CardModule } from 'primeng/card';
import { ButtonModule } from 'primeng/button';
import { TooltipModule } from 'primeng/tooltip';
import { InputTextModule } from 'primeng/inputtext';

@Component({
  selector: 'app-tooltip-demo',
  standalone: true,
  imports: [CardModule, ButtonModule, TooltipModule, InputTextModule],
  template: `
    <p-card header="Tooltip">
      <div style="display: flex; gap: 1rem; flex-wrap: wrap; align-items: center">
        <p-button label="Top" pTooltip="Tooltip on top" tooltipPosition="top" />
        <p-button
          label="Bottom"
          pTooltip="Tooltip on bottom"
          tooltipPosition="bottom"
          severity="secondary"
        />
        <p-button
          label="Left"
          pTooltip="Tooltip on left"
          tooltipPosition="left"
          severity="success"
        />
        <p-button
          label="Right"
          pTooltip="Tooltip on right"
          tooltipPosition="right"
          severity="warn"
        />
        <input
          type="text"
          pInputText
          placeholder="Hover me"
          pTooltip="Enter your name here"
          tooltipPosition="top"
        />
      </div>
    </p-card>
  `,
})
export class TooltipDemoComponent {}
