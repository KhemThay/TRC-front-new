import { Routes } from '@angular/router';
import { authGuard, publicGuard } from './core/guards/auth.guard';

export const routes: Routes = [
    { path: '', redirectTo: '/login', pathMatch: 'full' },
    {
        path: 'login',
        canActivate: [publicGuard],
        loadComponent: () =>
            import('./features/auth/login/login.component').then(
                (m) => m.LoginComponent
            ),
    },
    {
        path: 'otp',
        canActivate: [publicGuard],
        loadComponent: () =>
            import('./features/auth/otp/otp.component').then(
                (m) => m.OtpComponent
            ),
    },
    {
        path: 'admin-dashboard',
        canActivate: [authGuard],
        loadComponent: () =>
            import('./layout/admin-layout/admin-layout.component').then(
                (m) => m.AdminLayoutComponent
            ),
        children: [
            {
                path: '',
                loadComponent: () =>
                    import('./features/admin/dashboard/dashboard.component').then(
                        (m) => m.AdminDashboardComponent
                    ),
            },
            {
                path: 'application-forms',
                loadComponent: () =>
                    import(
                        './features/shared/role-based-application-forms/role-based-application-forms.component'
                    ).then((m) => m.RoleBasedApplicationFormsComponent),
            },
            {
                path: 'invoice-statement',
                loadComponent: () =>
                    import('./features/admin/invoice-statement/invoice-statement.component').then(
                        (m) => m.InvoiceStatementComponent
                    ),
            },
            {
                path: 'exchange-rate',
                loadComponent: () =>
                    import('./features/admin/exchange-rate/exchange-rate.component').then(
                        (m) => m.ExchangeRateComponent
                    ),
            },
        ],
    },
    {
        path: 'dashboard',
        canActivate: [authGuard],
        loadComponent: () =>
            import('./layout/customer-layout/customer-layout.component').then(
                (m) => m.CustomerLayoutComponent
            ),
        children: [
            {
                path: '',
                loadComponent: () =>
                    import('./features/customer/dashboard/dashboard.component').then(
                        (m) => m.CustomerDashboardComponent
                    ),
            },
            {
                path: 'application-forms',
                loadComponent: () =>
                    import(
                        './features/customer/application-form/application-form.component'
                    ).then((m) => m.ApplicationFormComponent),
            },
            {
                path: 'company',
                loadComponent: () =>
                    import('./features/customer/company/company.component').then(
                        (m) => m.CompanyComponent
                    ),
            },
            {
                path: 'employee',
                loadComponent: () =>
                    import('./features/customer/employee/employee.component').then(
                        (m) => m.EmployeeComponent
                    ),
            },
        ],
    },
    {
        path: 'superadmin-dashboard',
        canActivate: [authGuard],
        loadComponent: () =>
            import('./layout/superadmin-layout/superadmin-layout.component').then(
                (m) => m.SuperadminLayoutComponent
            ),
        children: [
            {
                path: '',
                redirectTo: 'user-management',
                pathMatch: 'full'
            },
            {
                path: 'user-management',
                loadComponent: () =>
                    import('./features/superadmin/user-management/user-management.component').then(
                        (m) => m.UserManagementComponent
                    ),
            },
        ],
    },
];
