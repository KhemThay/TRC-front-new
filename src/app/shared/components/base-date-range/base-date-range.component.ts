import { Component, Input, Output, EventEmitter, ElementRef, ViewChild, AfterViewInit, OnDestroy, forwardRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, NG_VALUE_ACCESSOR, ControlValueAccessor } from '@angular/forms';
import flatpickr from 'flatpickr';

@Component({
    selector: 'app-base-date-range',
    standalone: true,
    imports: [CommonModule, FormsModule],
    providers: [
        {
            provide: NG_VALUE_ACCESSOR,
            useExisting: forwardRef(() => BaseDateRangeComponent),
            multi: true
        }
    ],
    template: `
    <input 
      #dateInput
      type="text" 
      class="form-control date-input" 
      [placeholder]="placeholder" 
    />
  `,
    styles: [`
    .date-input {
      border: 1px solid var(--border-color, #ced4da);
      border-radius: var(--border-radius);
      padding: 0 0.75rem;
      height: 40px;
      font-size: 0.875rem;
      background-color: var(--white) !important;
      color: var(--text-color);
      transition: border-color 0.2s;
      width: 100%;
    }
    .date-input:focus {
      border-color: var(--primary, #0d6efd) !important;
      box-shadow: none !important;
      outline: none;
    }
    .date-input::placeholder {
      color: var(--gray-400, #adb5bd);
    }
  `]
})
export class BaseDateRangeComponent implements AfterViewInit, OnDestroy, ControlValueAccessor {
    @ViewChild('dateInput') dateInput!: ElementRef<HTMLInputElement>;
    @Input() placeholder: string = 'Select Date Range';

    private fpInstance: flatpickr.Instance | null = null;
    private value: string = '';

    onChange = (val: string) => { };
    onTouched = () => { };

    ngAfterViewInit() {
        this.fpInstance = flatpickr(this.dateInput.nativeElement, {
            mode: 'range',
            dateFormat: 'Y-m-d',
            defaultDate: this.value || undefined,
            onChange: (selectedDates, dateStr) => {
                this.value = dateStr;
                this.onChange(dateStr);
                this.onTouched();
            }
        });
    }

    ngOnDestroy() {
        if (this.fpInstance) {
            this.fpInstance.destroy();
        }
    }

    writeValue(val: string): void {
        this.value = val;
        if (this.fpInstance && val) {
            this.fpInstance.setDate(val);
        } else if (this.fpInstance && !val) {
            this.fpInstance.clear();
        }
    }

    registerOnChange(fn: any): void {
        this.onChange = fn;
    }

    registerOnTouched(fn: any): void {
        this.onTouched = fn;
    }
}
