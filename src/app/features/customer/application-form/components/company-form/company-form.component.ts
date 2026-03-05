import { Component, Input, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { BaseInputComponent } from '../../../../../shared/components/base-input/base-input.component';
import { BaseSelectOptionComponent } from '../../../../../shared/components/base-select-option/base-select-option.component';

@Component({
    selector: 'app-company-form',
    standalone: true,
    imports: [CommonModule, FormsModule, BaseInputComponent, BaseSelectOptionComponent],
    template: `
    <div>
        <div class="mb-3" *ngIf="isSelection">
            <app-base-select-option label="ព័ត៌មានរបស់ក្រុមហ៊ុន :" [(ngModel)]="company" [options]="companyOptions"></app-base-select-option>
        </div>
        
        <div *ngIf="company === '2' || !isSelection" class="card p-3 shadow-none border">
            <div class="row g-3">
                <div class="col-md-6">
                    <app-base-input placeholder="ឈ្មោះក្រុមហ៊ុនជាភាសាខ្មែរ" label="ឈ្មោះក្រុមហ៊ុន (ខ្មែរ)"></app-base-input>
                </div>
                <div class="col-md-6">
                    <app-base-input placeholder="ឈ្មោះក្រុមហ៊ុនជាភាសាឡាតាំង" label="ឈ្មោះក្រុមហ៊ុន (ឡាតាំង)"></app-base-input>
                </div>
                <div class="col-md-6">
                    <app-base-select-option placeholder="រាជធានី / ខេត្ត" label="រាជធានី / ខេត្ត"></app-base-select-option>
                </div>
                <div class="col-md-6">
                    <app-base-select-option placeholder="ស្រុក / ខណ្ឌ" label="ស្រុក / ខណ្ឌ"></app-base-select-option>
                </div>
                <div class="col-md-6">
                    <app-base-select-option placeholder="ឃុំ / សង្កាត់" label="ឃុំ / សង្កាត់"></app-base-select-option>
                </div>
                <div class="col-md-6">
                    <app-base-select-option placeholder="ភូមិ" label="ភូមិ"></app-base-select-option>
                </div>
                <div class="col-md-6">
                    <app-base-input placeholder="ផ្ទះលេខ" label="ផ្ទះលេខ"></app-base-input>
                </div>
                <div class="col-md-6">
                    <app-base-input placeholder="ឈ្មោះផ្លូវ / ផ្លូវលេខ" label="ឈ្មោះផ្លូវ / ផ្លូវលេខ"></app-base-input>
                </div>
                <div class="col-md-6">
                    <app-base-input placeholder="លេខទូរស័ព្ទ" label="លេខទូរស័ព្ទ"></app-base-input>
                </div>
                <div class="col-md-6">
                    <app-base-input placeholder="អ៊ីម៉ែល" label="អ៊ីម៉ែល"></app-base-input>
                </div>
            </div>
        </div>
    </div>
  `,
    styles: [`
    :host { display: block; }
  `]
})
export class CompanyFormComponent {
    @Input() isSelection = true;
    company = '2';

    companyOptions = [
        { value: '1', text: 'ក្រុមហ៊ុន អេប៊ីស៊ី' },
        { value: '2', text: 'ផ្សេងទៀត' },
    ];
}
