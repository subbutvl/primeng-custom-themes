import { Component, OnInit, signal } from '@angular/core';
import { CurrencyPipe } from '@angular/common';
import { CardModule } from 'primeng/card';
import { OrderListModule } from 'primeng/orderlist';

interface Product {
  id: number;
  name: string;
  category: string;
  price: number;
}

@Component({
  selector: 'app-orderlist-demo',
  standalone: true,
  imports: [CardModule, OrderListModule, CurrencyPipe],
  template: `
    <p-card header="Order List">
      <p-orderlist
        [value]="products()"
        [listStyle]="{ height: '300px' }"
        header="Products"
        (onChange)="onReorder($event)"
      >
        <ng-template let-product #item>
          <div style="display: flex; justify-content: space-between; padding: 0.5rem">
            <div>
              <div style="font-weight: bold">{{ product.name }}</div>
              <div style="color: var(--p-text-muted-color); font-size: 0.875rem">
                {{ product.category }}
              </div>
            </div>
            <div style="font-weight: bold; color: var(--p-primary-color)">
              {{ product.price | currency }}
            </div>
          </div>
        </ng-template>
      </p-orderlist>
    </p-card>
  `,
})
export class OrderListDemoComponent implements OnInit {
  products = signal<Product[]>([]);

  ngOnInit() {
    this.products.set([
      { id: 1, name: 'Laptop', category: 'Electronics', price: 999.99 },
      { id: 2, name: 'Smartphone', category: 'Electronics', price: 699.99 },
      { id: 3, name: 'Headphones', category: 'Accessories', price: 149.99 },
      { id: 4, name: 'Keyboard', category: 'Accessories', price: 79.99 },
      { id: 5, name: 'Mouse', category: 'Accessories', price: 39.99 },
    ]);
  }

  onReorder(event: any) {
    console.log('Reordered:', event.value);
  }
}
