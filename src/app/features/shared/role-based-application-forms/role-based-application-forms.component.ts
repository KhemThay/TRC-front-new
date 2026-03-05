import { Component, inject, computed, Type, signal } from '@angular/core';
import { NgComponentOutlet } from '@angular/common';
import { AuthService } from '../../../core/services/auth.service';

@Component({
  selector: 'app-role-based-application-forms',
  standalone: true,
  imports: [NgComponentOutlet],
  template: `
    @if (dynamicComponent()) {
      <ng-container *ngComponentOutlet="dynamicComponent()" />
    }
  `,
})
export class RoleBasedApplicationFormsComponent {
  private authStore = inject(AuthService);

  private roleComponentMap: Record<string, () => Promise<Type<any>>> = {
    Chair: () => import('../../chair/application-forms/application-forms.component').then(m => m.ApplicationFormsComponent),
    Admin: () => import('../../admin/application-forms/application-forms.component').then(m => m.ApplicationFormsComponent),
  };

  dynamicComponent = signal<Type<any> | null>(null);

  constructor() {
    this.loadComponentForRole();
  }

  private loadComponentForRole() {
    // Assume 'Chair' is the role name from the database
    const roleName = this.authStore.currentUser()?.role?.name;

    if (roleName && this.roleComponentMap[roleName]) {
      this.roleComponentMap[roleName]().then(component => {
        this.dynamicComponent.set(component);
      });
    }
  }
}
