import { Component, inject, signal, output } from '@angular/core';
import { RouterLink, RouterLinkActive, Router } from '@angular/router';
import { AuthService } from '../../core/services/auth.service';
import { BaseModalComponent } from '../../shared/components/base-modal/base-modal.component';
import { BaseButtonComponent } from '../../shared/components/base-button/base-button.component';
import { NgClass, NgOptimizedImage } from '@angular/common';
import { TooltipModule } from 'primeng/tooltip';

@Component({
    selector: 'app-customer-sidebar',
    standalone: true,
    imports: [RouterLink, RouterLinkActive, BaseModalComponent, BaseButtonComponent, NgClass, TooltipModule],
    templateUrl: './customer-sidebar.component.html',
    styleUrl: './customer-sidebar.component.css',
})
export class CustomerSidebarComponent {
    authStore = inject(AuthService);
    private router = inject(Router);

    collapsedChange = output<boolean>();
    mobileOpenChange = output<boolean>();

    showProfileModal = signal(false);
    isCollapsed = signal(false);
    isMobileOpen = signal(false);
    isDark = signal(false);
    isKhmer = signal(true);

    navItems = [
        { label: 'ទំព័រដើម', icon: 'bi-grid-1x2', route: '/dashboard', exact: true },
        { label: 'ពាក្យស្នើសុំទាំងអស់', icon: 'bi-file-earmark-text', route: '/dashboard/application-forms', exact: false },
        { label: 'ក្រុមហ៊ុន', icon: 'bi-building', route: '/dashboard/company', exact: false },
        { label: 'បុគ្គលិកក្រុមហ៊ុន', icon: 'bi-person-workspace', route: '/dashboard/employee', exact: false },
    ];

    toggleSidebar(): void {
        this.isCollapsed.update((v) => !v);
        this.collapsedChange.emit(this.isCollapsed());
    }

    handleLogout(): void {
        this.authStore.logout();
        this.showProfileModal.set(false);
        this.router.navigate(['/login']);
    }

    openMobile(): void {
        this.isMobileOpen.set(true);
    }

    closeMobile(): void {
        this.isMobileOpen.set(false);
    }

    toggleTheme(): void {
        this.isDark.update(v => !v);
    }

    toggleLanguage(): void {
        this.isKhmer.update(v => !v);
    }
}
