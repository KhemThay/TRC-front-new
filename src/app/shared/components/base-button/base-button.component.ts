import { Component, input, output } from '@angular/core';

@Component({
  selector: 'app-base-button',
  standalone: true,
  template: `
    <button
      [class]="'btn btn-' + variant() + ' ' + (isFullWidth() ? 'w-100 ' : '') + btnClass()"
      [type]="btnType()"
      [disabled]="isDisabled() || isLoading()"
      (click)="handleClick()">
      @if (isLoading()) {
        <span class="spinner-border spinner-border-sm me-2"></span>
      }
      <ng-content />
    </button>
  `,
  styles: [`
    :host { display: inline-block; }
    :host button {
      height: 40px;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      white-space: nowrap;
    }
  `],
})
export class BaseButtonComponent {
  variant = input<string>('primary');
  isLoading = input<boolean>(false);
  isDisabled = input<boolean>(false);
  btnType = input<string>('button');
  btnClass = input<string>('');
  isFullWidth = input<boolean>(true);

  btnClick = output<void>();

  handleClick(): void {
    if (!this.isDisabled() && !this.isLoading()) {
      this.btnClick.emit();
    }
  }
}
