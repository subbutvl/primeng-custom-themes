import { Component, signal } from '@angular/core';
import { CardModule } from 'primeng/card';
import { DrawerModule } from 'primeng/drawer';
import { ButtonModule } from 'primeng/button';

@Component({
  selector: 'app-drawer-demo',
  standalone: true,
  imports: [CardModule, DrawerModule, ButtonModule],
  template: `
    <p-card header="Drawer">
      <div style="display: flex; gap: 1rem; flex-wrap: wrap">
        <p-button label="Left" (onClick)="visibleLeft.set(true)" />
        <p-button label="Right" (onClick)="visibleRight.set(true)" severity="secondary" />
        <p-button label="Top" (onClick)="visibleTop.set(true)" severity="success" />
        <p-button label="Bottom" (onClick)="visibleBottom.set(true)" severity="warn" />
      </div>

      <p-drawer [(visible)]="visibleLeft" header="Left Drawer" position="left">
        <p>Content for left drawer panel.</p>
      </p-drawer>

      <p-drawer [(visible)]="visibleRight" header="Right Drawer" position="right">
        <p>Content for right drawer panel.</p>
      </p-drawer>

      <p-drawer [(visible)]="visibleTop" header="Top Drawer" position="top">
        <p>Content for top drawer panel.</p>
      </p-drawer>

      <p-drawer [(visible)]="visibleBottom" header="Bottom Drawer" position="bottom">
        <p>Content for bottom drawer panel.</p>
      </p-drawer>
    </p-card>
  `,
})
export class DrawerDemoComponent {
  visibleLeft = signal(false);
  visibleRight = signal(false);
  visibleTop = signal(false);
  visibleBottom = signal(false);
}
