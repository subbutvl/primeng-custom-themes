import { Component, signal } from '@angular/core';
import { JsonPipe } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { CardModule } from 'primeng/card';
import { InputTextModule } from 'primeng/inputtext';
import { TextareaModule } from 'primeng/textarea';
import { InputNumberModule } from 'primeng/inputnumber';
import { InputMaskModule } from 'primeng/inputmask';
import { ButtonModule } from 'primeng/button';

@Component({
  selector: 'app-form-controls-demo',
  standalone: true,
  imports: [
    CardModule,
    FormsModule,
    InputTextModule,
    TextareaModule,
    InputNumberModule,
    InputMaskModule,
    ButtonModule,
    JsonPipe,
  ],
  template: `
    <p-card header="Form Controls">
      <div style="display: flex; flex-direction: column; gap: 1rem">
        <div>
          <label for="username" style="display: block; margin-bottom: 0.5rem">Username:</label>
          <input
            type="text"
            pInputText
            id="username"
            [(ngModel)]="username"
            placeholder="Enter username"
            style="width: 100%"
          />
        </div>

        <div>
          <label for="email" style="display: block; margin-bottom: 0.5rem">Email:</label>
          <input
            type="email"
            pInputText
            id="email"
            [(ngModel)]="email"
            placeholder="Enter email"
            style="width: 100%"
          />
        </div>

        <div>
          <label for="bio" style="display: block; margin-bottom: 0.5rem">Bio:</label>
          <textarea
            pInputTextarea
            id="bio"
            [(ngModel)]="bio"
            rows="4"
            placeholder="Tell us about yourself"
            style="width: 100%"
          ></textarea>
        </div>

        <div>
          <label for="age" style="display: block; margin-bottom: 0.5rem">Age:</label>
          <p-inputnumber
            inputId="age"
            [(ngModel)]="age"
            [showButtons]="true"
            [min]="0"
            [max]="120"
            placeholder="Enter age"
            [style]="{ width: '100%' }"
          />
        </div>

        <div>
          <label for="price" style="display: block; margin-bottom: 0.5rem">Price:</label>
          <p-inputnumber
            inputId="price"
            [(ngModel)]="price"
            mode="currency"
            currency="USD"
            locale="en-US"
            placeholder="Enter price"
            [style]="{ width: '100%' }"
          />
        </div>

        <div>
          <label for="phone" style="display: block; margin-bottom: 0.5rem">Phone:</label>
          <p-inputmask
            inputId="phone"
            [(ngModel)]="phone"
            mask="(999) 999-9999"
            placeholder="(999) 999-9999"
            [style]="{ width: '100%' }"
          />
        </div>

        <div style="display: flex; gap: 0.5rem; justify-content: flex-end">
          <p-button label="Clear" severity="secondary" [outlined]="true" (onClick)="clear()" />
          <p-button label="Submit" (onClick)="submit()" />
        </div>

        @if (submitted()) {
        <div
          style="margin-top: 1rem; padding: 1rem; background: var(--p-primary-50); border-radius: 0.5rem"
        >
          <h4 style="margin-top: 0">Form Data:</h4>
          <pre style="margin: 0; font-size: 0.875rem">{{ getFormData() | json }}</pre>
        </div>
        }
      </div>
    </p-card>
  `,
})
export class FormControlsDemoComponent {
  username = signal('');
  email = signal('');
  bio = signal('');
  age = signal<number | null>(null);
  price = signal<number | null>(null);
  phone = signal('');
  submitted = signal(false);

  getFormData() {
    return {
      username: this.username(),
      email: this.email(),
      bio: this.bio(),
      age: this.age(),
      price: this.price(),
      phone: this.phone(),
    };
  }

  clear() {
    this.username.set('');
    this.email.set('');
    this.bio.set('');
    this.age.set(null);
    this.price.set(null);
    this.phone.set('');
    this.submitted.set(false);
  }

  submit() {
    this.submitted.set(true);
    console.log('Form submitted:', this.getFormData());
  }
}
