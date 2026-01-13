import { Component, signal } from '@angular/core';
import { CardModule } from 'primeng/card';
import { StepperModule } from 'primeng/stepper';
import { ButtonModule } from 'primeng/button';

@Component({
  selector: 'app-stepper-demo',
  standalone: true,
  imports: [CardModule, StepperModule, ButtonModule],
  template: `
    <p-card header="Stepper">
      <p-stepper [value]="1">
        <p-step-list>
          <p-step [value]="1">Personal Info</p-step>
          <p-step [value]="2">Address</p-step>
          <p-step [value]="3">Review</p-step>
        </p-step-list>
        <p-step-panels>
          <p-step-panel [value]="1">
            <ng-template #content let-activateCallback="activateCallback">
              <div style="padding: 1rem">
                <h4>Step 1: Personal Information</h4>
                <p>Enter your personal details here.</p>
                <div style="display: flex; justify-content: flex-end; margin-top: 1rem">
                  <p-button label="Next" (onClick)="activateCallback(2)" />
                </div>
              </div>
            </ng-template>
          </p-step-panel>
          <p-step-panel [value]="2">
            <ng-template #content let-activateCallback="activateCallback">
              <div style="padding: 1rem">
                <h4>Step 2: Address Information</h4>
                <p>Enter your address details here.</p>
                <div style="display: flex; justify-content: space-between; margin-top: 1rem">
                  <p-button label="Back" severity="secondary" (onClick)="activateCallback(1)" />
                  <p-button label="Next" (onClick)="activateCallback(3)" />
                </div>
              </div>
            </ng-template>
          </p-step-panel>
          <p-step-panel [value]="3">
            <ng-template #content let-activateCallback="activateCallback">
              <div style="padding: 1rem">
                <h4>Step 3: Review & Submit</h4>
                <p>Review your information and submit.</p>
                <div style="display: flex; justify-content: space-between; margin-top: 1rem">
                  <p-button label="Back" severity="secondary" (onClick)="activateCallback(2)" />
                  <p-button label="Submit" severity="success" />
                </div>
              </div>
            </ng-template>
          </p-step-panel>
        </p-step-panels>
      </p-stepper>
    </p-card>
  `,
})
export class StepperDemoComponent {}
