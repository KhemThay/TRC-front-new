import { Component, inject, signal, output } from '@angular/core';
import { RouterLink, RouterLinkActive, Router } from '@angular/router';
import { AuthService } from '../../core/services/auth.service';
import { BaseModalComponent } from '../../shared/components/base-modal/base-modal.component';
import { BaseButtonComponent } from '../../shared/components/base-button/base-button.component';
import { NgClass } from '@angular/common';
import { TooltipModule } from 'primeng/tooltip';

@Component({
    selector: 'app-superadmin-sidebar',
    standalone: true,
    imports: [RouterLink, RouterLinkActive, BaseModalComponent, BaseButtonComponent, NgClass, TooltipModule],
    templateUrl: './superadmin-sidebar.component.html',
    styleUrl: './superadmin-sidebar.component.css',
})
export class SuperadminSidebarComponent {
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
        { label: 'អ្នកប្រើប្រាស់', icon: 'bi-people', route: '/superadmin-dashboard/user-management', exact: false },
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
