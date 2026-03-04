import { Component, inject, computed, Type } from '@angular/core';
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

    // Placeholder components - these will be replaced once each role's view is migrated
    private roleComponentMap: Record<string, () => Promise<Type<any>>> = {
        // Technical: () => import('../../technical/application-forms/application-forms.component').then(m => m.ApplicationFormsComponent),
        // Head_Technical: () => import('../../head-technical/application-forms/application-forms.component').then(m => m.ApplicationFormsComponent),
        // TRC_Member: () => import('../../trc-member/application-forms/application-forms.component').then(m => m.ApplicationFormsComponent),
        // Chair: () => import('../../chair/application-forms/application-forms.component').then(m => m.ApplicationFormsComponent),
        // Admin: () => import('../../admin/application-forms/application-forms.component').then(m => m.ApplicationFormsComponent),
    };

    dynamicComponent = computed(() => {
        const role = this.authStore.currentUser()?.role?.name;
        // For now return null until role-specific components are migrated
        return null;
    });
}
