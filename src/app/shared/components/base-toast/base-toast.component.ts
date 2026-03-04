import { Component, inject } from '@angular/core';
import { NgClass } from '@angular/common';
import { ToastService } from '../../../core/services/toast.service';
import { BaseButtonComponent } from '../base-button/base-button.component';

@Component({
    selector: 'app-base-toast',
    standalone: true,
    imports: [BaseButtonComponent, NgClass],
    templateUrl: './base-toast.component.html',
    styleUrl: './base-toast.component.css',
})
export class BaseToastComponent {
    toastService = inject(ToastService);

    getIcon(type: string): string {
        switch (type) {
            case 'success': return 'bi-check-circle-fill';
            case 'danger': return 'bi-x-circle-fill';
            case 'warning': return 'bi-exclamation-triangle-fill';
            case 'info': return 'bi-info-circle-fill';
            default: return 'bi-bell-fill';
        }
    }
}
