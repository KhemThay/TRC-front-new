import { Component, inject, signal } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from '../../../core/services/auth.service';
import { useLoginValidator } from '../../../core/utils/validators';
import { BaseButtonComponent } from '../../../shared/components/base-button/base-button.component';
import { FormsModule } from '@angular/forms';
import { IconFieldModule } from 'primeng/iconfield';
import { InputIconModule } from 'primeng/inputicon';
import { InputTextModule } from 'primeng/inputtext';

@Component({
    selector: 'app-login',
    standalone: true,
    imports: [BaseButtonComponent, FormsModule, IconFieldModule, InputIconModule, InputTextModule],
    templateUrl: './login.component.html',
    styles: [`
        :host ::ng-deep .p-iconfield input:focus {
            border-color: var(--primary, #0d6efd) !important;
            box-shadow: none !important;
            outline: none;
        }
        :host ::ng-deep .p-iconfield .p-inputicon {
            color: var(--gray-400, #adb5bd);
        }
    `],
})
export class LoginComponent {
    authStore = inject(AuthService);
    private router = inject(Router);

    private validator = useLoginValidator();
    errors = this.validator.errors;
    private validateUsername = this.validator.validateUsername;
    private validatePassword = this.validator.validatePassword;
    private resetErrors = this.validator.resetErrors;

    username = signal('');
    password = signal('');
    showPassword = signal(false);
    currentYear = new Date().getFullYear();

    togglePassword(): void {
        this.showPassword.update(v => !v);
    }

    onUsernameBlur(): void {
        this.validateUsername(this.username());
    }

    onPasswordBlur(): void {
        this.validatePassword(this.password());
    }

    onUsernameInput(event: Event): void {
        this.username.set((event.target as HTMLInputElement).value);
    }

    onPasswordInput(event: Event): void {
        this.password.set((event.target as HTMLInputElement).value);
    }

    async handleLogin(): Promise<void> {
        this.resetErrors();

        const isUsernameValid = this.validateUsername(this.username());
        const isPasswordValid = this.validatePassword(this.password());

        if (!isUsernameValid || !isPasswordValid) {
            return;
        }

        const isSuccess = await this.authStore.login({
            username: this.username(),
            password: this.password(),
        });

        if (isSuccess) {
            this.router.navigate(['/otp']);
        }
    }
}

