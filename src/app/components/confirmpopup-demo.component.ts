import { Component } from '@angular/core';
import { CardModule } from 'primeng/card';
import { ButtonModule } from 'primeng/button';
import { ConfirmPopupModule } from 'primeng/confirmpopup';
import { ConfirmationService } from 'primeng/api';

@Component({
  selector: 'app-confirmpopup-demo',
  standalone: true,
  imports: [CardModule, ButtonModule, ConfirmPopupModule],
  providers: [ConfirmationService],
  template: `
    <p-card header="Confirm Popup">
      <p-confirmpopup />
      <div style="display: flex; gap: 1rem; flex-wrap: wrap">
        <p-button label="Delete" severity="danger" (onClick)="confirm($event)" />
        <p-button label="Archive" severity="warn" (onClick)="confirmArchive($event)" />
      </div>
    </p-card>
  `,
})
export class ConfirmPopupDemoComponent {
  constructor(private confirmationService: ConfirmationService) {}

  confirm(event: Event) {
    this.confirmationService.confirm({
      target: event.target as EventTarget,
      message: 'Do you want to delete this record?',
      icon: 'pi pi-trash',
      acceptButtonStyleClass: 'p-button-danger p-button-sm',
      rejectButtonStyleClass: 'p-button-sm',
      accept: () => {
        console.log('Deleted');
      },
    });
  }

  confirmArchive(event: Event) {
    this.confirmationService.confirm({
      target: event.target as EventTarget,
      message: 'Archive this item?',
      icon: 'pi pi-inbox',
      acceptButtonStyleClass: 'p-button-warning p-button-sm',
      rejectButtonStyleClass: 'p-button-sm',
      accept: () => {
        console.log('Archived');
      },
    });
  }
}
