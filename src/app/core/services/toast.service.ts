import { Injectable, signal } from '@angular/core';

export interface Toast {
    id: number;
    message: string;
    type: string;
}

@Injectable({ providedIn: 'root' })
export class ToastService {
    toasts = signal<Toast[]>([]);

    showToast(message: string, type: string = 'success', duration: number = 3000): void {
        const id = Date.now() + Math.random();
        this.toasts.update((current) => [...current, { id, message, type }]);

        if (duration > 0) {
            setTimeout(() => {
                this.removeToast(id);
            }, duration);
        }
    }

    removeToast(id: number): void {
        this.toasts.update((current) => current.filter((t) => t.id !== id));
    }
}
