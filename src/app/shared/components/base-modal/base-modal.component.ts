import {
    Component,
    input,
    model,
    output,
    ElementRef,
    viewChild,
    OnDestroy,
    effect,
    afterNextRender,
    contentChild,
    TemplateRef
} from '@angular/core';
import { NgClass, NgTemplateOutlet } from '@angular/common';

declare var bootstrap: any;

@Component({
    selector: 'app-base-modal',
    standalone: true,
    imports: [NgClass, NgTemplateOutlet],
    templateUrl: './base-modal.component.html',
    styleUrl: './base-modal.component.css',
})
export class BaseModalComponent implements OnDestroy {
    isOpen = model<boolean>(false);
    title = input<string>('');
    size = input<string>('md');

    hidden = output<void>();

    modalEl = viewChild<ElementRef>('modalEl');
    footerContent = contentChild<TemplateRef<any>>('footer');

    private modalInstance: any = null;
    private initialized = false;

    private readonly sizeMap: Record<string, string> = {
        sm: 'modal-sm',
        md: '',
        lg: 'modal-lg',
        xl: 'modal-xl',
        middleFull: 'modal-xl modal-fullscreen-lg-down',
        fullScreen: 'modal-fullscreen',
    };

    get sizeClass(): string {
        return this.sizeMap[this.size()] || '';
    }

    constructor() {
        // Initialize Bootstrap Modal after DOM is rendered
        afterNextRender(() => {
            const el = this.modalEl()?.nativeElement;
            if (el) {
                this.modalInstance = new bootstrap.Modal(el, {
                    backdrop: 'static',
                    keyboard: false,
                    focus: false,
                });

                el.addEventListener('hidden.bs.modal', () => {
                    this.isOpen.set(false);
                    this.hidden.emit();
                });

                this.initialized = true;

                // Show if isOpen was already true before initialization
                if (this.isOpen()) {
                    this.modalInstance.show();
                }
            }
        });

        // Watch for isOpen changes AFTER initialization
        effect(() => {
            const val = this.isOpen();
            // Only react after Bootstrap Modal has been initialized
            if (!this.initialized || !this.modalInstance) return;
            if (val) {
                this.modalInstance.show();
            } else {
                this.modalInstance.hide();
            }
        });
    }

    close(): void {
        if (this.modalInstance) {
            this.modalInstance.hide();
        }
    }

    ngOnDestroy(): void {
        if (this.modalInstance) {
            this.modalInstance.hide();
            this.modalInstance.dispose();
            this.modalInstance = null;
            this.initialized = false;
        }

        // Clean up any leftover backdrop elements
        document.querySelectorAll('.modal-backdrop').forEach((el) => el.remove());
        document.body.classList.remove('modal-open');
        document.body.style.removeProperty('overflow');
        document.body.style.removeProperty('padding-right');
    }
}
