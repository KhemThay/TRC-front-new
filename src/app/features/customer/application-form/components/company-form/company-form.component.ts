import { Component, Input, signal, OnChanges, SimpleChanges } from '@angular/core';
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
        <div class="mb-2" *ngIf="isSelection">
            <app-base-select-option label="ព័ត៌មានរបស់ក្រុមហ៊ុន :" [(ngModel)]="company" [options]="companyOptions"></app-base-select-option>
        </div>
        
        <div *ngIf="company === '2' || !isSelection" class="card p-3 shadow-none border">
            <div class="row g-3">
                <div class="col-md-6">
                    <app-base-input placeholder="ឈ្មោះក្រុមហ៊ុនជាភាសាខ្មែរ" label="ឈ្មោះក្រុមហ៊ុន (ខ្មែរ)" [(value)]="nameKm"></app-base-input>
                </div>
                <div class="col-md-6">
                    <app-base-input placeholder="ឈ្មោះក្រុមហ៊ុនជាភាសាឡាតាំង" label="ឈ្មោះក្រុមហ៊ុន (ឡាតាំង)" [(value)]="nameEn"></app-base-input>
                </div>
                <div class="col-md-6">
                    <app-base-select-option placeholder="រាជធានី / ខេត្ត" label="រាជធានី / ខេត្ត" [(ngModel)]="capitalProvince"></app-base-select-option>
                </div>
                <div class="col-md-6">
                    <app-base-select-option placeholder="ស្រុក / ខណ្ឌ" label="ស្រុក / ខណ្ឌ" [(ngModel)]="district"></app-base-select-option>
                </div>
                <div class="col-md-6">
                    <app-base-select-option placeholder="ឃុំ / សង្កាត់" label="ឃុំ / សង្កាត់" [(ngModel)]="commune"></app-base-select-option>
                </div>
                <div class="col-md-6">
                    <app-base-select-option placeholder="ភូមិ" label="ភូមិ" [(ngModel)]="village"></app-base-select-option>
                </div>
                <div class="col-md-6">
                    <app-base-input placeholder="ផ្ទះលេខ" label="ផ្ទះលេខ" [(value)]="houseNo"></app-base-input>
                </div>
                <div class="col-md-6">
                    <app-base-input placeholder="ឈ្មោះផ្លូវ / ផ្លូវលេខ" label="ឈ្មោះផ្លូវ / ផ្លូវលេខ" [(value)]="streetNo"></app-base-input>
                </div>
                <div class="col-md-6">
                    <app-base-input placeholder="លេខទូរស័ព្ទ" label="លេខទូរស័ព្ទ" [(value)]="phone"></app-base-input>
                </div>
                <div class="col-md-6">
                    <app-base-input placeholder="អ៊ីម៉ែល" label="អ៊ីម៉ែល" [(value)]="email"></app-base-input>
                </div>
            </div>
        </div>
    </div>
  `,
    styles: [`
    :host { display: block; }
  `]
})
export class CompanyFormComponent implements OnChanges {
    @Input() isSelection = true;
    @Input() formData: any = null;

    company = '1';

    // Form field signals
    nameKm = signal('');
    nameEn = signal('');
    capitalProvince = '';
    district = '';
    commune = '';
    village = '';
    houseNo = signal('');
    streetNo = signal('');
    phone = signal('');
    email = signal('');

    companyOptions = [
        { value: '1', text: 'ក្រុមហ៊ុន អេប៊ីស៊ី' },
        { value: '2', text: 'ផ្សេងទៀត' },
    ];

    ngOnChanges(changes: SimpleChanges): void {
        if (changes['formData']) {
            const data = this.formData;
            if (data) {
                this.nameKm.set(data.name_km || '');
                this.nameEn.set(data.name_en || '');
                this.capitalProvince = data.capital_province || '';
                this.district = data.district || '';
                this.commune = data.commune || '';
                this.village = data.village || '';
                this.houseNo.set(data.house_no || '');
                this.streetNo.set(data.street_no || '');
                this.phone.set(data.phone || '');
                this.email.set(data.email || '');
            } else {
                this.nameKm.set('');
                this.nameEn.set('');
                this.capitalProvince = '';
                this.district = '';
                this.commune = '';
                this.village = '';
                this.houseNo.set('');
                this.streetNo.set('');
                this.phone.set('');
                this.email.set('');
            }
        }
    }
}
