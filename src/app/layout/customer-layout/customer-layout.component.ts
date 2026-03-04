import { Component, inject, signal, viewChild } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { CustomerSidebarComponent } from '../customer-sidebar/customer-sidebar.component';

@Component({
    selector: 'app-customer-layout',
    standalone: true,
    imports: [RouterOutlet, CustomerSidebarComponent],
    templateUrl: './customer-layout.component.html',
    styleUrl: './customer-layout.component.css',
})
export class CustomerLayoutComponent {
    sidebarCollapsed = signal(false);
    sidebarRef = viewChild<CustomerSidebarComponent>('sidebarRef');

    openMobileSidebar(): void {
        this.sidebarRef()?.openMobile();
    }
}
