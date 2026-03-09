import { Component, inject } from '@angular/core';
import { BaseStatCardComponent } from '../../../shared/components/base-stat-card/base-stat-card.component';

import { AuthService } from '../../../core/services/auth.service';

@Component({
    selector: 'app-dashboard',
    standalone: true,
    imports: [BaseStatCardComponent],
    templateUrl: './dashboard.component.html',
    styleUrl: './dashboard.component.css'
})
export class DashboardComponent {
    authStore = inject(AuthService);

    formattedDate() {
        const d = new Date();
        return d.toLocaleDateString('km-KH', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' });
    }
}
