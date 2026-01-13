import { Component, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CardModule } from 'primeng/card';
import { SliderModule } from 'primeng/slider';

@Component({
  selector: 'app-slider-demo',
  standalone: true,
  imports: [CardModule, SliderModule, FormsModule],
  template: `
    <p-card header="Slider">
      <div style="display: flex; flex-direction: column; gap: 1.5rem">
        <div>
          <label for="basic" style="display: block; margin-bottom: 0.5rem">
            Basic: <strong>{{ value() }}</strong>
          </label>
          <p-slider [(ngModel)]="value" inputId="basic" />
        </div>

        <div>
          <label for="step" style="display: block; margin-bottom: 0.5rem">
            Step (10): <strong>{{ stepValue() }}</strong>
          </label>
          <p-slider [(ngModel)]="stepValue" [step]="10" inputId="step" />
        </div>

        <div>
          <label for="range" style="display: block; margin-bottom: 0.5rem">
            Range (20-80): <strong>{{ rangeValue() }}</strong>
          </label>
          <p-slider [(ngModel)]="rangeValue" [min]="20" [max]="80" inputId="range" />
        </div>

        <div>
          <label for="vertical" style="display: block; margin-bottom: 0.5rem">
            Vertical: <strong>{{ verticalValue() }}</strong>
          </label>
          <p-slider
            [(ngModel)]="verticalValue"
            orientation="vertical"
            inputId="vertical"
            [style]="{ height: '200px' }"
          />
        </div>
      </div>
    </p-card>
  `,
})
export class SliderDemoComponent {
  value = signal(50);
  stepValue = signal(40);
  rangeValue = signal(50);
  verticalValue = signal(60);
}
