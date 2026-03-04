import { Component, input, output, model } from '@angular/core';

@Component({
    selector: 'app-base-input',
    standalone: true,
    template: `
    @if (label()) {
      <label [for]="id()" class="form-label text-default small fw-medium">
        {{ label() }} @if (required()) { <span class="text-danger">*</span> }
      </label>
    }
    <input
      style="height: 40px;"
      [id]="id()"
      [type]="type()"
      [value]="value()"
      [placeholder]="placeholder()"
      [class]="'form-control shadow-none' + (error() ? ' is-invalid' : '')"
      [disabled]="disabled()"
      (input)="onInput($event)"
      [attr.aria-required]="required()"
      (blur)="blurEvent.emit()" />
    @if (error()) {
      <div class="invalid-feedback">{{ error() }}</div>
    }
  `,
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
