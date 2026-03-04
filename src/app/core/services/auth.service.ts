import { Injectable, inject, signal } from '@angular/core';
import { Router } from '@angular/router';
import { ApiService } from './api.service';
import { ToastService } from './toast.service';
import { handleApiError } from '../utils/api-error.util';
import { firstValueFrom } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class AuthService {
    private api = inject(ApiService);
    private toastService = inject(ToastService);
    private router = inject(Router);

    currentUser = signal<any>(null);
    pendingUsername = signal<string | null>(
        sessionStorage.getItem('pendingUsername') || null
    );
    token = signal<string | null>(
        localStorage.getItem('accessToken') || null
    );
    isAuthenticated = signal<boolean>(
        localStorage.getItem('isAuthenticated') === 'true'
    );
    isLoading = signal<boolean>(false);

    async login(payload: { username: string; password: string }): Promise<boolean> {
        this.isLoading.set(true);
        try {
            const response: any = await firstValueFrom(
                this.api.post('/auth/login', payload)
            );

            if (response.result) {
                const username = response.data.username || payload.username;
                this.pendingUsername.set(username);
                sessionStorage.setItem('pendingUsername', username);

                this.toastService.showToast(response.message, 'success');
                return true;
            } else {
                this.toastService.showToast(response.message || 'Login failed', 'danger');
                return false;
            }
        } catch (error) {
            handleApiError(error, this.toastService);
            return false;
        } finally {
            this.isLoading.set(false);
        }
    }

    async verifyOtp(otp: string): Promise<string | null> {
        this.isLoading.set(true);
        try {
            const response: any = await firstValueFrom(
                this.api.post('/auth/verify-otp', {
                    username: this.pendingUsername(),
                    otp: otp,
                })
            );

            if (response.result) {
                const { user, token: accessToken } = response.data;

                this.currentUser.set(user);

                this.token.set(accessToken);
                localStorage.setItem('accessToken', accessToken);

                this.isAuthenticated.set(true);
                localStorage.setItem('isAuthenticated', 'true');

                // Clear pending session once fully logged in
                this.pendingUsername.set(null);
                sessionStorage.removeItem('pendingUsername');

                this.toastService.showToast(response.message, 'success');
                return user.role.name;
            } else {
                this.toastService.showToast(response.message || 'OTP verification failed', 'danger');
                return null;
            }
        } catch (error) {
            handleApiError(error, this.toastService);
            return null;
        } finally {
            this.isLoading.set(false);
        }
    }

    async logout(): Promise<void> {
        this.isLoading.set(true);
        try {
            if (this.token()) {
                await firstValueFrom(this.api.delete('/auth/logout'));
            }
        } catch (error) {
            handleApiError(error, this.toastService);
        } finally {
            this.currentUser.set(null);
            this.token.set(null);
            this.isAuthenticated.set(false);

            this.pendingUsername.set(null);
            sessionStorage.removeItem('pendingUsername');

            localStorage.removeItem('accessToken');
            localStorage.removeItem('isAuthenticated');

            this.isLoading.set(false);
            this.router.navigate(['/login']);
        }
    }

    async checkAuth(): Promise<boolean> {
        const storedToken = localStorage.getItem('accessToken');
        const isAuthStored = localStorage.getItem('isAuthenticated') === 'true';

        if (!storedToken || !isAuthStored) {
            this.currentUser.set(null);
            this.token.set(null);
            this.isAuthenticated.set(false);
            return false;
        }

        if (this.currentUser()) return true;

        try {
            this.token.set(storedToken);
            this.isAuthenticated.set(true);

            const response: any = await firstValueFrom(
                this.api.get('/auth/profile')
            );

            if (response.result) {
                this.currentUser.set(response.data);
                return true;
            }
            return false;
        } catch (error: any) {
            if (error.status === 401) {
                await this.logout();
                return false;
            }
            return true;
        }
    }
}
