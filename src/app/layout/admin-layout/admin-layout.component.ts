import { Component, inject, signal, viewChild } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { AdminSidebarComponent } from '../admin-sidebar/admin-sidebar.component';

@Component({
    selector: 'app-admin-layout',
    standalone: true,
    imports: [RouterOutlet, AdminSidebarComponent],
    templateUrl: './admin-layout.component.html',
    styleUrl: './admin-layout.component.css',
})
export class AdminLayoutComponent {
    sidebarCollapsed = signal(false);
    sidebarRef = viewChild<AdminSidebarComponent>('sidebarRef');

    openMobileSidebar(): void {
        this.sidebarRef()?.openMobile();
    }
}
