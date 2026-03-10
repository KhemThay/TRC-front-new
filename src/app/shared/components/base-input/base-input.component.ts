import { Component, input, output, model } from '@angular/core';
import { FloatLabelModule } from 'primeng/floatlabel';
import { InputTextModule } from 'primeng/inputtext';

@Component({
  selector: 'app-base-input',
  standalone: true,
  imports: [FloatLabelModule, InputTextModule],
  template: `
    <p-floatlabel variant="on">
        <input
            pInputText
            [id]="id() || 'input_' + label()"
            [type]="type()"
            [value]="value()"
            [class]="'w-100 shadow-none' + (error() ? ' ng-invalid ng-dirty' : '')"
            [disabled]="disabled()"
            (input)="onInput($event)"
            [attr.aria-required]="required()"
            (blur)="blurEvent.emit()" />
        @if (label()) {
            <label [for]="id() || 'input_' + label()">
                {{ label() }} @if (required()) { <span class="text-danger">*</span> }
            </label>
        }
    </p-floatlabel>
    @if (error()) {
        <small class="text-danger mt-1 d-block">{{ error() }}</small>
    }
  `,
  styles: [`
    :host ::ng-deep .p-inputtext {
        height: 40px;
        background-color: var(--white) !important;
        border-color: var(--border-color) !important;
        border-radius: var(--border-radius) !important;
        color: #212529 !important;
        font-size: 0.875rem !important;
        transition: none !important;
    }
    :host ::ng-deep .p-inputtext:enabled:focus,
    :host ::ng-deep .p-inputtext:enabled:hover {
        border-color: var(--primary) !important;
        outline: none !important;
        box-shadow: none !important;
    }
    :host ::ng-deep .p-floatlabel:has(input:focus) label,
    :host ::ng-deep .p-floatlabel:has(input.p-filled) label {
        color: var(--primary) !important;
        font-weight: 500 !important;
        font-size: 0.8rem !important;
    }
    :host ::ng-deep .p-floatlabel label {
        background-color: var(--white) !important;
        color: var(--text-color);
        font-size: 0.875rem;
        font-weight: 400;
        padding: 0 0.25rem;
    }
    :host ::ng-deep .p-inputtext.ng-invalid.ng-dirty {
        border-color: var(--clr-danger) !important;
    }
  `]
})
export class BaseInputComponent {
  value = model<string | number>('');
  label = input<string>('');
  placeholder = input<string>('');
  id = input<string>('');
  type = input<string>('text');
  error = input<string>('');
  disabled = input<boolean>(false);
  required = input<boolean>(false);

  blurEvent = output<void>();

  onInput(event: Event): void {
    const target = event.target as HTMLInputElement;
    this.value.set(target.value);
  }
}
