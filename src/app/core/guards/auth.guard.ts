import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { AuthService } from '../services/auth.service';

export const authGuard: CanActivateFn = async (route, state) => {
    const authService = inject(AuthService);
    const router = inject(Router);

    const hasToken = !!localStorage.getItem('accessToken');
    const isAuthStored = localStorage.getItem('isAuthenticated') === 'true';

    if (!hasToken || !isAuthStored) {
        router.navigate(['/login']);
        return false;
    }

    const isVerifiedAuth = await authService.checkAuth();

    if (!isVerifiedAuth) {
        router.navigate(['/login']);
        return false;
    }

    const userRole = authService.currentUser()?.role?.name;

    // Prevent Customer from accessing admin routes
    if (userRole === 'Customer' && state.url.startsWith('/admin-dashboard')) {
        router.navigate(['/dashboard']);
        return false;
    }

    // Prevent non-Customer from accessing customer routes
    if (userRole !== 'Customer' && state.url.startsWith('/dashboard')) {
        router.navigate(['/admin-dashboard']);
        return false;
    }

    return true;
};

// Guard for public pages (login, otp) — redirect if already authenticated
export const publicGuard: CanActivateFn = async (route, state) => {
    const authService = inject(AuthService);
    const router = inject(Router);

    const hasToken = !!localStorage.getItem('accessToken');
    const isAuthStored = localStorage.getItem('isAuthenticated') === 'true';

    if (!hasToken || !isAuthStored) {
        return true;
    }

    const isVerifiedAuth = await authService.checkAuth();

    if (isVerifiedAuth) {
        const userRole = authService.currentUser()?.role?.name;
        if (userRole === 'Customer') {
            router.navigate(['/dashboard']);
        } else {
            router.navigate(['/admin-dashboard']);
        }
        return false;
    }

    return true;
};
