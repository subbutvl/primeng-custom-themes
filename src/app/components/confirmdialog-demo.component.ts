import { Component } from '@angular/core';
import { CardModule } from 'primeng/card';
import { ButtonModule } from 'primeng/button';
import { ConfirmDialogModule } from 'primeng/confirmdialog';
import { ConfirmationService } from 'primeng/api';

@Component({
  selector: 'app-confirmdialog-demo',
  standalone: true,
  imports: [CardModule, ButtonModule, ConfirmDialogModule],
  providers: [ConfirmationService],
  template: `
    <p-card header="Confirm Dialog">
      <p-confirmdialog />
      <div style="display: flex; gap: 1rem; flex-wrap: wrap">
        <p-button label="Delete" severity="danger" (onClick)="confirm()" />
        <p-button label="Save Changes" severity="success" (onClick)="confirmSave()" />
      </div>
    </p-card>
  `,
})
export class ConfirmDialogDemoComponent {
  constructor(private confirmationService: ConfirmationService) {}

  confirm() {
    this.confirmationService.confirm({
      message: 'Are you sure you want to delete this item?',
      header: 'Delete Confirmation',
      icon: 'pi pi-exclamation-triangle',
      acceptButtonStyleClass: 'p-button-danger',
      accept: () => {
        console.log('Accepted');
      },
      reject: () => {
        console.log('Rejected');
      },
    });
  }

  confirmSave() {
    this.confirmationService.confirm({
      message: 'Do you want to save these changes?',
      header: 'Save Confirmation',
      icon: 'pi pi-info-circle',
      acceptButtonStyleClass: 'p-button-success',
      accept: () => {
        console.log('Changes saved');
      },
    });
  }
}
