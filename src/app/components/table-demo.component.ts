import { Component, OnInit } from '@angular/core';
import { CurrencyPipe } from '@angular/common';
import { CardModule } from 'primeng/card';
import { TableModule } from 'primeng/table';

interface Product {
  id: number;
  name: string;
  category: string;
  price: number;
  quantity: number;
}

@Component({
  selector: 'app-table-demo',
  standalone: true,
  imports: [CardModule, TableModule, CurrencyPipe],
  template: `
    <p-card header="Table">
      <p-table [value]="products" [tableStyle]="{ 'min-width': '50rem' }">
        <ng-template #header>
          <tr>
            <th>ID</th>
            <th>Name</th>
            <th>Category</th>
            <th>Price</th>
            <th>Quantity</th>
          </tr>
        </ng-template>
        <ng-template #body let-product>
          <tr>
            <td>{{ product.id }}</td>
            <td>{{ product.name }}</td>
            <td>{{ product.category }}</td>
            <td>{{ product.price | currency }}</td>
            <td>{{ product.quantity }}</td>
          </tr>
        </ng-template>
      </p-table>
    </p-card>
  `,
})
export class TableDemoComponent implements OnInit {
  products: Product[] = [];

  ngOnInit() {
    this.products = [
      { id: 1, name: 'Laptop', category: 'Electronics', price: 999.99, quantity: 10 },
      { id: 2, name: 'Smartphone', category: 'Electronics', price: 699.99, quantity: 25 },
      { id: 3, name: 'Headphones', category: 'Accessories', price: 149.99, quantity: 50 },
      { id: 4, name: 'Keyboard', category: 'Accessories', price: 79.99, quantity: 30 },
      { id: 5, name: 'Mouse', category: 'Accessories', price: 39.99, quantity: 45 },
    ];
  }
}
