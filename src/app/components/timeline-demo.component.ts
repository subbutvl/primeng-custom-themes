import { Component, OnInit } from '@angular/core';
import { CardModule } from 'primeng/card';
import { TimelineModule } from 'primeng/timeline';

interface TimelineEvent {
  status: string;
  date: string;
  icon: string;
  color: string;
  description: string;
}

@Component({
  selector: 'app-timeline-demo',
  standalone: true,
  imports: [CardModule, TimelineModule],
  template: `
    <p-card header="Timeline">
      <p-timeline [value]="events" align="alternate">
        <ng-template #content let-event>
          <div style="padding: 0.5rem">
            <div style="font-weight: bold; margin-bottom: 0.25rem">{{ event.status }}</div>
            <div style="color: var(--p-text-muted-color); font-size: 0.875rem">
              {{ event.date }}
            </div>
            <p style="margin-top: 0.5rem">{{ event.description }}</p>
          </div>
        </ng-template>
        <ng-template #marker let-event>
          <span
            class="pi {{ event.icon }}"
            [style]="{
              color: event.color,
              fontSize: '1.5rem'
            }"
          ></span>
        </ng-template>
      </p-timeline>
    </p-card>
  `,
})
export class TimelineDemoComponent implements OnInit {
  events: TimelineEvent[] = [];

  ngOnInit() {
    this.events = [
      {
        status: 'Ordered',
        date: '15/10/2024 10:30',
        icon: 'pi-shopping-cart',
        color: '#9C27B0',
        description: 'Order placed successfully',
      },
      {
        status: 'Processing',
        date: '15/10/2024 14:00',
        icon: 'pi-cog',
        color: '#673AB7',
        description: 'Order is being processed',
      },
      {
        status: 'Shipped',
        date: '16/10/2024 08:00',
        icon: 'pi-send',
        color: '#FF9800',
        description: 'Package shipped from warehouse',
      },
      {
        status: 'Delivered',
        date: '18/10/2024 16:15',
        icon: 'pi-check',
        color: '#4CAF50',
        description: 'Package delivered successfully',
      },
    ];
  }
}
