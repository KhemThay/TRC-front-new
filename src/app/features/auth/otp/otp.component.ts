import { Component, inject, signal, computed, OnInit, viewChildren, ElementRef, afterNextRender } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from '../../../core/services/auth.service';
import { useOtpValidator } from '../../../core/utils/validators';
import { BaseButtonComponent } from '../../../shared/components/base-button/base-button.component';
import { NgClass } from '@angular/common';

@Component({
    selector: 'app-otp',
    standalone: true,
    imports: [BaseButtonComponent, NgClass],
    templateUrl: './otp.component.html',
})
export class OtpComponent implements OnInit {
    private router = inject(Router);
    authStore = inject(AuthService);

    private validator = useOtpValidator();
    errors = this.validator.errors;
    private validateOtp = this.validator.validateOtp;
    private resetErrors = this.validator.resetErrors;

    otpLength = 6;
    otpDigits = signal<string[]>(Array(6).fill(''));
    otpInputRefs = viewChildren<ElementRef>('otpInput');

    otp = computed(() => this.otpDigits().join(''));
    apiError = signal('');

    // Track indices for template iteration
    otpIndices = Array.from({ length: 6 }, (_, i) => i);
    currentYear = new Date().getFullYear();

    constructor() {
        afterNextRender(() => {
            const refs = this.otpInputRefs();
            if (refs.length > 0) {
                refs[0].nativeElement.focus();
            }
        });
    }

    ngOnInit(): void {
        if (!this.authStore.pendingUsername()) {
            this.router.navigate(['/login']);
        }
    }

    focusInput(index: number): void {
        const refs = this.otpInputRefs();
        if (refs[index]) {
            refs[index].nativeElement.focus();
        }
    }

    onInput(event: Event, index: number): void {
        const inputElement = event.target as HTMLInputElement;
        const value = inputElement.value;
        const numericValue = value.replace(/[^0-9]/g, '');
        const newDigits = [...this.otpDigits()];
        newDigits[index] = numericValue.slice(-1);
        this.otpDigits.set(newDigits);

        // Force the input element value to match the model
        inputElement.value = newDigits[index] || '';

        if (numericValue && index < this.otpLength - 1) {
            this.focusInput(index + 1);
        }
    }

    onKeydown(event: KeyboardEvent, index: number): void {
        if (event.key === 'Backspace' && !this.otpDigits()[index] && index > 0) {
            this.focusInput(index - 1);
        } else if (/^[0-9]$/.test(event.key)) {
            event.preventDefault();
            const newDigits = [...this.otpDigits()];
            newDigits[index] = event.key;
            this.otpDigits.set(newDigits);

            if (this.errors.otp()) {
                this.resetErrors();
                this.apiError.set('');
            }

            if (index < this.otpLength - 1) {
                this.focusInput(index + 1);
            }
        }
    }

    onPaste(event: ClipboardEvent): void {
        event.preventDefault();
        const pastedData = event.clipboardData?.getData('text').replace(/[^0-9]/g, '') || '';
        if (!pastedData) return;

        const digits = pastedData.split('');
        const newDigits = [...this.otpDigits()];
        digits.forEach((digit, i) => {
            if (i < this.otpLength) {
                newDigits[i] = digit;
            }
        });
        this.otpDigits.set(newDigits);

        const focusIndex = Math.min(digits.length, this.otpLength - 1);
        this.focusInput(focusIndex);

        this.validateOtp(this.otp());
    }

    async handleOtp(): Promise<void> {
        this.apiError.set('');
        this.resetErrors();

        if (!this.validateOtp(this.otp())) {
            return;
        }

        try {
            const roleName = await this.authStore.verifyOtp(this.otp());

            if (!roleName) return;

            if (roleName === 'Customer') {
                this.router.navigate(['/dashboard']);
            } else if (roleName.toLowerCase() === 'super admin' || roleName.toLowerCase() === 'superadmin') {
                this.router.navigate(['/superadmin-dashboard']);
            } else {
                this.router.navigate(['/admin-dashboard']);
            }
        } catch (error: any) {
            this.apiError.set(error.message);
        }
    }

    goBack(): void {
        this.router.navigate(['/login']);
    }
}
