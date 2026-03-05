import { Component, Input, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { BaseInputComponent } from '../../../../../shared/components/base-input/base-input.component';
import { BaseSelectOptionComponent } from '../../../../../shared/components/base-select-option/base-select-option.component';

@Component({
    selector: 'app-applicant-form',
    standalone: true,
    imports: [CommonModule, FormsModule, BaseInputComponent, BaseSelectOptionComponent],
    template: `
    <div>
        <div class="mb-3" *ngIf="isSelection">
            <app-base-select-option label="ព័ត៌មានរបស់អ្នកស្នើសុំ :" [(ngModel)]="applicant" [options]="applicantOptions"></app-base-select-option>
        </div>
        
        <div *ngIf="applicant === '2' || !isSelection" class="card p-3 shadow-none border">
            <div class="row g-3">
                <div class="col-md-6">
                    <app-base-input placeholder="ឈ្មោះជាភាសាខ្មែរ" label="នាមត្រកូល (ខ្មែរ)"></app-base-input>
                </div>
                <div class="col-md-6">
                    <app-base-input placeholder="ឈ្មោះជាភាសាខ្មែរ" label="នាមខ្លួន (ខ្មែរ)"></app-base-input>
                </div>
                <div class="col-md-6">
                    <app-base-select-option label="ភេទ" placeholder="ជ្រើសរើសភេទ" [options]="genderOptions"></app-base-select-option>
                </div>
                <div class="col-md-6">
                    <app-base-select-option label="សញ្ជាតិ" placeholder="ជ្រើសរើសសញ្ជាតិ" [options]="nationalityOptions"></app-base-select-option>
                </div>
                <div class="col-md-12">
                    <app-base-input placeholder="លេខអត្តសញ្ញាណបណ្ណ / លិខិតឆ្លងដែន" label="អត្តសញ្ញាណបណ្ណ / លិខិតឆ្លងដែន"></app-base-input>
                </div>
                <div class="col-md-6">
                    <app-base-select-option label="មុខរបរ" placeholder="ជ្រើសរើសមុខរបរ" [options]="occupationOptions"></app-base-select-option>
                </div>
                <div class="col-md-6">
                    <app-base-input placeholder="លេខទូរស័ព្ទ" label="លេខទូរស័ព្ទ"></app-base-input>
                </div>
                <div class="col-md-6">
                    <app-base-input placeholder="អ៊ីម៉ែល" label="អ៊ីម៉ែល"></app-base-input>
                </div>
                <div class="col-md-6">
                    <app-base-input placeholder="ទីកន្លែងកំណើត" label="ទីកន្លែងកំណើត"></app-base-input>
                </div>
                <div class="col-md-6">
                    <app-base-input placeholder="អាសយដ្ឋានបច្ចុប្បន្ន" label="អាសយដ្ឋានបច្ចុប្បន្ន"></app-base-input>
                </div>
                <div class="col-md-6">
                    <app-base-input placeholder="ផ្សេងៗ" label="ផ្សេងៗ"></app-base-input>
                </div>
            </div>
        </div>
    </div>
  `,
    styles: [`
    :host { display: block; }
  `]
})
export class ApplicantFormComponent {
    @Input() isSelection = true;
    applicant = '2';

    applicantOptions = [
        { value: '1', text: 'សុខ សៅ' },
        { value: '2', text: 'ផ្សេងទៀត' },
    ];

    genderOptions = [
        { value: 'Male', text: 'ប្រុស' },
        { value: 'Female', text: 'ស្រី' }
    ];

    nationalityOptions = [
        { value: 'Khmer', text: 'ខ្មែរ' },
        { value: 'Other', text: 'ផ្សេងទៀត' }
    ];

    occupationOptions = [
        { value: 'Employee', text: 'បុគ្គលិក' },
        { value: 'Business Owner', text: 'ម្ចាស់អាជីវកម្ម' },
        { value: 'Other', text: 'ផ្សេងទៀត' }
    ];
}
