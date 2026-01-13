import { Component } from '@angular/core';
import { CardModule } from 'primeng/card';
import { TabsModule } from 'primeng/tabs';

@Component({
  selector: 'app-tabs-demo',
  standalone: true,
  imports: [CardModule, TabsModule],
  template: `
    <p-card header="Tabs">
      <p-tabs value="0">
        <p-tablist>
          <p-tab value="0">Profile</p-tab>
          <p-tab value="1">Settings</p-tab>
          <p-tab value="2">Activity</p-tab>
        </p-tablist>
        <p-tabpanels>
          <p-tabpanel value="0">
            <div style="padding: 1rem">
              <h3>Profile Information</h3>
              <p>View and edit your profile details here.</p>
            </div>
          </p-tabpanel>
          <p-tabpanel value="1">
            <div style="padding: 1rem">
              <h3>Settings</h3>
              <p>Manage your application settings and preferences.</p>
            </div>
          </p-tabpanel>
          <p-tabpanel value="2">
            <div style="padding: 1rem">
              <h3>Activity Log</h3>
              <p>Review your recent activities and changes.</p>
            </div>
          </p-tabpanel>
        </p-tabpanels>
      </p-tabs>
    </p-card>
  `,
})
export class TabsDemoComponent {}
