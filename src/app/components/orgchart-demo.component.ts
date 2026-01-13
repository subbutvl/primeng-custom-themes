import { Component, OnInit } from '@angular/core';
import { CardModule } from 'primeng/card';
import { OrganizationChartModule } from 'primeng/organizationchart';
import { TreeNode } from 'primeng/api';

@Component({
  selector: 'app-orgchart-demo',
  standalone: true,
  imports: [CardModule, OrganizationChartModule],
  template: `
    <p-card header="Organization Chart">
      <p-organizationchart [value]="data" [collapsible]="true">
        <ng-template let-node #node>
          <div style="padding: 0.5rem; text-align: center">
            <div style="font-weight: bold">{{ node.label }}</div>
            @if (node.data) {
            <div style="color: var(--p-text-muted-color); font-size: 0.875rem">
              {{ node.data }}
            </div>
            }
          </div>
        </ng-template>
      </p-organizationchart>
    </p-card>
  `,
})
export class OrgChartDemoComponent implements OnInit {
  data: TreeNode[] = [];

  ngOnInit() {
    this.data = [
      {
        label: 'CEO',
        data: 'John Smith',
        expanded: true,
        children: [
          {
            label: 'CTO',
            data: 'Jane Doe',
            expanded: true,
            children: [
              {
                label: 'Dev Manager',
                data: 'Mike Johnson',
              },
              {
                label: 'QA Manager',
                data: 'Sarah Williams',
              },
            ],
          },
          {
            label: 'CFO',
            data: 'Robert Brown',
            expanded: true,
            children: [
              {
                label: 'Accountant',
                data: 'Emily Davis',
              },
            ],
          },
        ],
      },
    ];
  }
}
