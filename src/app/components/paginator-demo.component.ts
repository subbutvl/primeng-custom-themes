import { Component, signal } from '@angular/core';
import { CardModule } from 'primeng/card';
import { PaginatorModule } from 'primeng/paginator';

@Component({
  selector: 'app-paginator-demo',
  standalone: true,
  imports: [CardModule, PaginatorModule],
  template: `
    <p-card header="Paginator">
      <div style="margin-bottom: 1rem">
        <p>
          Showing {{ first() + 1 }} to {{ Math.min(first() + rows(), totalRecords) }} of
          {{ totalRecords }} entries
        </p>
      </div>
      <p-paginator
        [first]="first()"
        [rows]="rows()"
        [totalRecords]="totalRecords"
        [rowsPerPageOptions]="[10, 20, 30]"
        (onPageChange)="onPageChange($event)"
      />
    </p-card>
  `,
})
export class PaginatorDemoComponent {
  first = signal(0);
  rows = signal(10);
  totalRecords = 120;
  Math = Math;

  onPageChange(event: any) {
    this.first.set(event.first);
    this.rows.set(event.rows);
  }
}
