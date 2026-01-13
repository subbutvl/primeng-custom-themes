import { Component } from '@angular/core';
import { CardModule } from 'primeng/card';
import { ButtonModule } from 'primeng/button';

@Component({
  selector: 'app-card-demo',
  standalone: true,
  imports: [CardModule, ButtonModule],
  template: `
    <div
      style="display: grid; grid-template-columns: repeat(auto-fit, minmax(300px, 1fr)); gap: 1rem"
    >
      <p-card header="Simple Card">
        <p>
          Lorem ipsum dolor sit amet, consectetur adipisicing elit. Inventore sed consequuntur error
          repudiandae numquam deserunt quisquam.
        </p>
      </p-card>

      <p-card header="Card with Footer">
        <p>
          Lorem ipsum dolor sit amet, consectetur adipisicing elit. Inventore sed consequuntur error
          repudiandae.
        </p>
        <ng-template #footer>
          <div style="display: flex; gap: 0.5rem; justify-content: flex-end">
            <p-button label="Cancel" severity="secondary" [text]="true" />
            <p-button label="Save" />
          </div>
        </ng-template>
      </p-card>

      <p-card subheader="Subtitle here">
        <ng-template #header>
          <div style="font-size: 1.25rem; font-weight: bold; padding: 1rem">Card Header</div>
        </ng-template>
        <p>Advanced card with custom header and subheader styling.</p>
      </p-card>
    </div>
  `,
})
export class CardDemoComponent {}
