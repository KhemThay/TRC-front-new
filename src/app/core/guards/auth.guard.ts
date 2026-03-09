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

    // Check Super Admin routes
    if (state.url.startsWith('/superadmin-dashboard')) {
        if (userRole?.toLowerCase() !== 'super admin' && userRole?.toLowerCase() !== 'superadmin') {
            const redirectUrl = userRole === 'Customer' ? '/dashboard' : '/admin-dashboard';
            router.navigate([redirectUrl]);
            return false;
        }
        return true;
    }

    // Check Admin routes
    if (state.url.startsWith('/admin-dashboard')) {
        if (userRole?.toLowerCase() === 'super admin' || userRole?.toLowerCase() === 'superadmin') {
            router.navigate(['/superadmin-dashboard']);
            return false;
        }
        if (userRole === 'Customer') {
            router.navigate(['/dashboard']);
            return false;
        }
        return true;
    }

    // Check Customer routes
    if (state.url.startsWith('/dashboard')) {
        if (userRole !== 'Customer') {
            const redirectUrl = (userRole?.toLowerCase() === 'super admin' || userRole?.toLowerCase() === 'superadmin')
                ? '/superadmin-dashboard'
                : '/admin-dashboard';
            router.navigate([redirectUrl]);
            return false;
        }
        return true;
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
        } else if (userRole?.toLowerCase() === 'super admin' || userRole?.toLowerCase() === 'superadmin') {
            router.navigate(['/superadmin-dashboard']);
        } else {
            router.navigate(['/admin-dashboard']);
        }
        return false;
    }

    return true;
};
