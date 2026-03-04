import { inject } from '@angular/core';
import { ToastService } from '../services/toast.service';

export function useToast() {
    const store = inject(ToastService);

    const success = (message: string, duration?: number) =>
        store.showToast(message, 'success', duration);
    const error = (message: string, duration?: number) =>
        store.showToast(message, 'danger', duration);
    const warning = (message: string, duration?: number) =>
        store.showToast(message, 'warning', duration);
    const info = (message: string, duration?: number) =>
        store.showToast(message, 'info', duration);

    return { success, error, warning, info, show: store.showToast.bind(store) };
}
