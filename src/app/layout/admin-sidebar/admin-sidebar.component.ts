import { Component, inject, signal, output } from '@angular/core';
import { RouterLink, RouterLinkActive, Router } from '@angular/router';
import { AuthService } from '../../core/services/auth.service';
import { BaseModalComponent } from '../../shared/components/base-modal/base-modal.component';
import { BaseButtonComponent } from '../../shared/components/base-button/base-button.component';
import { NgClass } from '@angular/common';
import { TooltipModule } from 'primeng/tooltip';

@Component({
    selector: 'app-admin-sidebar',
    standalone: true,
    imports: [RouterLink, RouterLinkActive, BaseModalComponent, BaseButtonComponent, NgClass, TooltipModule],
    templateUrl: './admin-sidebar.component.html',
    styleUrl: './admin-sidebar.component.css',
})
export class AdminSidebarComponent {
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
        { label: 'ទំព័រដើម', icon: 'bi-grid-1x2', route: '/admin-dashboard', exact: true },
        { label: 'ពាក្យស្នើសុំទាំងអស់', icon: 'bi-file-earmark-text', route: '/admin-dashboard/application-forms', exact: false },
        { label: 'របាយការណ៍ចំណូល', icon: 'bi-receipt', route: '/admin-dashboard/invoice-statement', exact: false },
        { label: 'អត្រាប្ដូរប្រាក់', icon: 'bi-currency-exchange', route: '/admin-dashboard/exchange-rate', exact: false },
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
