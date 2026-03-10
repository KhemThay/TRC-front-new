import {
  Component,
  Input,
  forwardRef,
  input,
  computed,
  signal,
  ChangeDetectionStrategy,
  HostListener,
  ElementRef,
  ViewChild
} from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, NG_VALUE_ACCESSOR, ControlValueAccessor } from '@angular/forms';
import { OverlayModule } from '@angular/cdk/overlay';
import { FloatLabelModule } from 'primeng/floatlabel';

@Component({
  selector: 'app-base-select-option',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [
    CommonModule,
    FormsModule,
    OverlayModule,
    FloatLabelModule
  ],
  providers: [
    {
      provide: NG_VALUE_ACCESSOR,
      useExisting: forwardRef(() => BaseSelectOptionComponent),
      multi: true
    }
  ],
  template: `
    <!-- FloatLabel Wrapper when Label exists -->
    @if (label()) {
      <p-floatlabel variant="on">
        <ng-container *ngTemplateOutlet="comboboxTpl"></ng-container>
        <label>
            {{ label() }} @if (required()) { <span class="text-danger">*</span> }
        </label>
      </p-floatlabel>
    } @else {
      <!-- Normal Wrapper when no Label -->
      <ng-container *ngTemplateOutlet="comboboxTpl"></ng-container>
    }

    <!-- Combobox Inner Template -->
    <ng-template #comboboxTpl>
      <div class="combobox-wrapper">
        <div 
          cdkOverlayOrigin 
          #origin="cdkOverlayOrigin" 
          class="select-box" 
          [class.p-focus]="isOpen()"
          [class.p-inputwrapper-focus]="isOpen()"
          [class.p-filled]="value() !== null && value() !== ''"
          [class.p-inputwrapper-filled]="value() !== null && value() !== ''"
          [class.disabled]="disabled()"
          (click)="toggleDropdown()"
          tabindex="0"
          (keydown)="onKeyDown($event)"
        >
          <div class="combobox-label">
            <span class="selected-label-text" [class.text-muted]="!value()">
              {{ displayValue() }}
            </span>
          </div>
          
          <input 
            type="button"
            [attr.aria-label]="label() || 'dropdown'" 
            class="hidden-input"
            [disabled]="disabled()"
            [attr.aria-expanded]="isOpen()"
            aria-haspopup="listbox"
          />
          
          <span class="dropdown-arrow bi bi-chevron-down" [class.rotated]="isOpen()" aria-hidden="true"></span>
        </div>
        
        <ng-container *ngTemplateOutlet="dropdownTpl"></ng-container>
      </div>
    </ng-template>

    <!-- Dropdown Overlay Template -->
    <ng-template #dropdownTpl>
      <ng-template
        cdkConnectedOverlay
        [cdkConnectedOverlayOrigin]="originEl!"
        [cdkConnectedOverlayOpen]="isOpen()"
        [cdkConnectedOverlayHasBackdrop]="true"
        cdkConnectedOverlayBackdropClass="cdk-overlay-transparent-backdrop"
        (backdropClick)="closeDropdown()"
        [cdkConnectedOverlayWidth]="originWidth"
      >
        <div class="popup-container shadow-sm border" role="listbox">
          <div class="listbox">
            @if (showClear() && value()) {
              <div role="option" aria-selected="false" (click)="onOptionSelect(null, $event)" class="option-item text-danger">
                <span class="option-text"><i class="bi bi-x me-2"></i>Clear Selection</span>
              </div>
            }
            @for (opt of options(); track opt.value) {
              <div 
                role="option" 
                [attr.aria-selected]="value() === opt.value"
                (click)="onOptionSelect(opt.value, $event)" 
                class="option-item" 
                [class.selected]="value() === opt.value"
              >
                <span class="option-text">{{ opt.text }}</span>
                @if (checkmark() && value() === opt.value) {
                  <span class="option-check bi bi-check2 text-primary"></span>
                }
              </div>
            }
            @if (options().length === 0) {
              <div class="p-2 text-muted small text-center">No options available</div>
            }
          </div>
        </div>
      </ng-template>
    </ng-template>
  `,
  styles: [`
    :host {
      display: block;
      width: 100%;
    }
    
    :host ::ng-deep .p-floatlabel:has(.p-inputwrapper-focus) label,
    :host ::ng-deep .p-floatlabel:has(.p-inputwrapper-filled) label {
        color: var(--primary) !important;
        font-weight: 500 !important;
        font-size: 0.8rem !important;
        padding: 0 0.25rem;
    }
    :host ::ng-deep .p-floatlabel label {
      background-color: var(--white) !important;
      color: var(--text-color) !important;
      font-size: 0.875rem;
      font-weight: 400;
      padding: 0 0.25rem;
      pointer-events: none;
    }

    .combobox-wrapper {
      display: block;
      width: 100%;
      position: relative;
    }
    .select-box {
      display: flex;
      position: relative;
      align-items: center;
      width: 100%;
      height: 40px;
      padding: 0 2.5rem 0 0.75rem;
      background-color: var(--white) !important;
      border: 1px solid var(--border-color, #ced4da) !important;
      border-radius: var(--border-radius, 0.375rem);
      transition: none;
      cursor: pointer;
    }
    .select-box:hover:not(.disabled) {
      border-color: var(--primary) !important;
      outline: none !important;
      box-shadow: none !important;
    }
    .select-box:focus {
      border-color: var(--primary) !important;
      outline: none;
    }
    .select-box.p-focus {
      border-color: var(--primary) !important;
      outline: none;
      box-shadow: none !important;
    }
    .select-box.disabled {
      background-color: var(--bs-secondary-bg, #e9ecef) !important;
      cursor: not-allowed;
      opacity: 0.65;
    }
    .combobox-label {
      display: flex;
      align-items: center;
      flex: 1;
      pointer-events: none;
      font-size: 0.875rem;
      color: var(--text-color);
      word-break: normal;
      overflow-wrap: break-word;
    }
    .selected-label-text {
      color: #212529;
    }
    .selected-label-text.text-muted {
      color: var(--gray-500, #adb5bd) !important;
    }
    .hidden-input {
      opacity: 0;
      cursor: inherit;
      width: 100%;
      height: 100%;
      border: none;
      position: absolute;
      top: 0;
      left: 0;
      z-index: 2;
      background: transparent;
    }
    .dropdown-arrow {
      position: absolute;
      right: 0.75rem;
      color: var(--gray-500, #adb5bd);
      pointer-events: none;
      transition: transform 150ms ease-in-out;
    }
    .dropdown-arrow.rotated {
      transform: rotate(180deg);
    }
    
    .popup-container {
      width: 100%;
      margin-top: 4px;
      margin-bottom: 4px;
      border-radius: var(--border-radius, 0.375rem);
      background-color: var(--white);
      max-height: 250px;
      overflow: hidden;
      display: flex;
      flex-direction: column;
    }
    .listbox {
      display: flex;
      flex-direction: column;
      overflow-y: auto;
      max-height: 100%;
      padding: 0.3rem;
    }
    
    /* Scrollbar Styling */
    .listbox::-webkit-scrollbar {
      width: 6px;
    }
    .listbox::-webkit-scrollbar-track {
      background: transparent;
    }
    .listbox::-webkit-scrollbar-thumb {
      background-color: var(--gray-400, #ced4da);
      border-radius: 10px;
    }
    .listbox::-webkit-scrollbar-thumb:hover {
      background-color: var(--gray-500, #adb5bd);
    }
    
    .option-item {
      display: flex;
      cursor: pointer;
      align-items: center;
      padding: 0.5rem 0.75rem;
      font-size: 0.875rem;
      color: var(--text-color);
      border-radius: var(--border-radius, 0.375rem);
      transition: background-color 0.2s;
    }
    .option-item:hover {
      background-color: var(--bg-badge-secondary, #f1f5f9);
    }
    .option-item.selected {
      background-color: var(--primary-light, #e7f1ff);
      color: var(--primary, #0d6efd);
      font-weight: 500;
    }
    .option-text {
      flex: 1;
      word-break: normal;
      overflow-wrap: break-word;
      padding-right: 0.5rem;
    }
    .option-check {
      font-size: 1rem;
    }
  `]
})
export class BaseSelectOptionComponent implements ControlValueAccessor {
  options = input<any[]>([]);
  placeholder = input<string>('Select...');
  label = input<string>('');
  required = input<boolean>(false);
  checkmark = input<boolean>(true);
  showClear = input<boolean>(true);

  value = signal<any>(null);
  isOpen = signal(false);
  disabled = signal(false);
  originWidth: number | string = '100%';

  onChange = (val: any) => { };
  onTouched = () => { };

  @ViewChild('origin', { read: ElementRef }) originEl?: ElementRef;

  displayValue = computed(() => {
    const currentVal = this.value();
    if (currentVal === null || currentVal === undefined || currentVal === '') {
      return this.label() ? '' : this.placeholder();
    }
    const opts = this.options();
    const selected = opts.find(o => o.value == currentVal);
    return selected ? selected.text : (this.label() ? '' : this.placeholder());
  });

  writeValue(val: any): void {
    this.value.set(val);
  }

  registerOnChange(fn: any): void {
    this.onChange = fn;
  }

  registerOnTouched(fn: any): void {
    this.onTouched = fn;
  }

  setDisabledState(isDisabled: boolean): void {
    this.disabled.set(isDisabled);
  }

  toggleDropdown() {
    if (this.disabled()) return;
    if (this.isOpen()) {
      this.closeDropdown();
    } else {
      this.openDropdown();
    }
  }

  openDropdown() {
    if (this.disabled()) return;
    if (this.originEl) {
      this.originWidth = this.originEl.nativeElement.offsetWidth;
    }
    this.isOpen.set(true);
  }

  closeDropdown() {
    this.isOpen.set(false);
    this.onTouched();
  }

  onOptionSelect(val: any, event: Event) {
    event.stopPropagation();
    this.value.set(val);
    this.onChange(val);
    this.closeDropdown();
  }

  onKeyDown(event: KeyboardEvent) {
    if (this.disabled()) return;

    switch (event.key) {
      case 'Enter':
      case ' ':
        event.preventDefault();
        this.toggleDropdown();
        break;
      case 'Escape':
        if (this.isOpen()) {
          event.preventDefault();
          this.closeDropdown();
        }
        break;
      case 'ArrowDown':
        if (!this.isOpen()) {
          event.preventDefault();
          this.openDropdown();
        }
        break;
    }
  }
}
