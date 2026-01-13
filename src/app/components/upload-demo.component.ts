import { Component } from '@angular/core';
import { CardModule } from 'primeng/card';
import { FileUploadModule } from 'primeng/fileupload';

@Component({
  selector: 'app-upload-demo',
  standalone: true,
  imports: [CardModule, FileUploadModule],
  template: `
    <p-card header="File Upload">
      <p-fileupload
        name="files[]"
        [multiple]="true"
        accept="image/*"
        [maxFileSize]="1000000"
        (onSelect)="onSelect($event)"
        (onClear)="onClear()"
        [auto]="false"
      >
        <ng-template #header>
          <div style="padding: 1rem">
            <span>Drag and drop files here or click to browse</span>
          </div>
        </ng-template>
        <ng-template #content>
          <div style="padding: 1rem">
            <p style="color: var(--p-text-muted-color)">Accepted formats: Images only (max 1MB)</p>
          </div>
        </ng-template>
      </p-fileupload>
    </p-card>
  `,
})
export class UploadDemoComponent {
  onSelect(event: any) {
    console.log('Files selected:', event.files);
  }

  onClear() {
    console.log('Upload cleared');
  }
}
