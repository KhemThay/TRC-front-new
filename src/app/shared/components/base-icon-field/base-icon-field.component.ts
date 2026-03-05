import { Component, Input, forwardRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, NG_VALUE_ACCESSOR, ControlValueAccessor } from '@angular/forms';
import { IconFieldModule } from 'primeng/iconfield';
import { InputIconModule } from 'primeng/inputicon';
import { InputTextModule } from 'primeng/inputtext';

@Component({
    selector: 'app-base-icon-field',
    standalone: true,
    imports: [CommonModule, FormsModule, IconFieldModule, InputIconModule, InputTextModule],
    providers: [
        {
            provide: NG_VALUE_ACCESSOR,
            useExisting: forwardRef(() => BaseIconFieldComponent),
            multi: true
        }
    ],
    template: `
    <p-iconfield styleClass="base-icon-field">
        <p-inputicon styleClass="bi bi-search" />
        <input 
            type="text" 
            pInputText 
            [(ngModel)]="value" 
            (ngModelChange)="onInputChange($event)"
            [placeholder]="placeholder" 
            style="width: 100%; height: 40px; border: 1px solid var(--border-color); border-radius: var(--border-radius); font-size: 0.875rem; background-color: var(--white) !important; color: #212529;" 
        />
    </p-iconfield>
  `,
    styles: [`
    :host {
        display: block;
        width: 100%;
    }
    :host ::ng-deep .base-icon-field {
        width: 100%;
    }
    :host ::ng-deep .base-icon-field input:focus {
        border-color: var(--primary, #0d6efd) !important;
        box-shadow: none !important;
    }
    :host ::ng-deep .base-icon-field .p-inputicon {
        color: #adb5bd;
    }
    :host ::ng-deep .base-icon-field input::placeholder {
        color: #adb5bd;
    }
  `]
})
export class BaseIconFieldComponent implements ControlValueAccessor {
    @Input() placeholder: string = 'Search...';

    value: string = '';

    onChange = (val: string) => { };
    onTouched = () => { };

    writeValue(val: string): void {
        this.value = val;
    }

    registerOnChange(fn: any): void {
        this.onChange = fn;
    }

    registerOnTouched(fn: any): void {
        this.onTouched = fn;
    }

    onInputChange(val: string) {
        this.value = val;
        this.onChange(this.value);
        this.onTouched();
    }
}
