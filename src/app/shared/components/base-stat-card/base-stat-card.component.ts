import { Component, input } from '@angular/core';

@Component({
    selector: 'app-base-stat-card',
    standalone: true,
    templateUrl: './base-stat-card.component.html',
    styleUrls: ['./base-stat-card.component.css']
})
export class BaseStatCardComponent {
    title = input.required<string>();
    value = input.required<string | number>();
    icon = input.required<string>();
    variant = input<string>('primary');
    isLoading = input<boolean>(false);
    trend = input<string>('0%');
    trendDirection = input<string>('up');
    trendLabel = input<string>('ខែនេះ');
}
