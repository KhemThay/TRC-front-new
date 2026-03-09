import { Component, inject, signal, viewChild } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { SuperadminSidebarComponent } from '../superadmin-sidebar/superadmin-sidebar.component';

@Component({
    selector: 'app-superadmin-layout',
    standalone: true,
    imports: [RouterOutlet, SuperadminSidebarComponent],
    templateUrl: './superadmin-layout.component.html',
    styleUrl: './superadmin-layout.component.css',
})
export class SuperadminLayoutComponent {
    sidebarCollapsed = signal(false);
    sidebarRef = viewChild<SuperadminSidebarComponent>('sidebarRef');

    openMobileSidebar(): void {
        this.sidebarRef()?.openMobile();
    }
}
