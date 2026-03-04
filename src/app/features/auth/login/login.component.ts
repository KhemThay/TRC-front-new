import { Component, inject, signal } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from '../../../core/services/auth.service';
import { useLoginValidator } from '../../../core/utils/validators';
import { BaseInputComponent } from '../../../shared/components/base-input/base-input.component';
import { BaseButtonComponent } from '../../../shared/components/base-button/base-button.component';

@Component({
    selector: 'app-login',
    standalone: true,
    imports: [BaseInputComponent, BaseButtonComponent],
    templateUrl: './login.component.html',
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

    onUsernameBlur(): void {
        this.validateUsername(this.username());
    }

    onPasswordBlur(): void {
        this.validatePassword(this.password());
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
