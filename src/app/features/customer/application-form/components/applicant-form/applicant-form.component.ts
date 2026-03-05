import { Component, Input, signal, OnChanges, SimpleChanges } from '@angular/core';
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
            <app-base-select-option label="\u1796\u17D0\u178F\u17CC\u1798\u17B6\u1793\u179A\u1794\u179F\u17CB\u17A2\u17D2\u1793\u1780\u179F\u17D2\u1793\u17BE\u179F\u17BB\u17C6 :" [(ngModel)]="applicant" [options]="applicantOptions"></app-base-select-option>
        </div>
        
        <div *ngIf="applicant === '2' || !isSelection" class="card p-3 shadow-none border">
            <div class="row g-3">
                <div class="col-md-6">
                    <app-base-input placeholder="\u1788\u17D2\u1798\u17C4\u17C7\u1787\u17B6\u1797\u17B6\u179F\u17B6\u1781\u17D2\u1798\u17C2\u179A" label="\u1793\u17B6\u1798\u178F\u17D2\u179A\u1780\u17BC\u179B (\u1781\u17D2\u1798\u17C2\u179A)" [(value)]="nameKm"></app-base-input>
                </div>
                <div class="col-md-6">
                    <app-base-input placeholder="\u1788\u17D2\u1798\u17C4\u17C7\u1787\u17B6\u1797\u17B6\u179F\u17B6\u1781\u17D2\u1798\u17C2\u179A" label="\u1793\u17B6\u1798\u1781\u17D2\u179B\u17BD\u1793 (\u1781\u17D2\u1798\u17C2\u179A)" [(value)]="nameEn"></app-base-input>
                </div>
                <div class="col-md-6">
                    <app-base-select-option label="\u1797\u17C1\u178F" placeholder="\u1787\u17D2\u179A\u17BE\u179F\u179A\u17BE\u179F\u1797\u17C1\u178F" [options]="genderOptions" [(ngModel)]="gender"></app-base-select-option>
                </div>
                <div class="col-md-6">
                    <app-base-select-option label="\u179F\u1789\u17D2\u1787\u17B6\u178F\u17B7" placeholder="\u1787\u17D2\u179A\u17BE\u179F\u179A\u17BE\u179F\u179F\u1789\u17D2\u1787\u17B6\u178F\u17B7" [options]="nationalityOptions" [(ngModel)]="nationality"></app-base-select-option>
                </div>
                <div class="col-md-12">
                    <app-base-input placeholder="\u179B\u17C1\u1781\u17A2\u178F\u17D2\u178F\u179F\u1789\u17D2\u1789\u17B6\u178E\u1794\u178E\u17D2\u178E / \u179B\u17B7\u1781\u17B7\u178F\u1786\u17D2\u179B\u1784\u178A\u17C2\u1793" label="\u17A2\u178F\u17D2\u178F\u179F\u1789\u17D2\u1789\u17B6\u178E\u1794\u178E\u17D2\u178E / \u179B\u17B7\u1781\u17B7\u178F\u1786\u17D2\u179B\u1784\u178A\u17C2\u1793" [(value)]="identityNumber"></app-base-input>
                </div>
                <div class="col-md-6">
                    <app-base-select-option label="\u1798\u17BB\u1781\u179A\u1794\u179A" placeholder="\u1787\u17D2\u179A\u17BE\u179F\u179A\u17BE\u179F\u1798\u17BB\u1781\u179A\u1794\u179A" [options]="occupationOptions" [(ngModel)]="occupation"></app-base-select-option>
                </div>
                <div class="col-md-6">
                    <app-base-input placeholder="\u179B\u17C1\u1781\u1791\u17BC\u179A\u179F\u17D0\u1796\u17D2\u1791" label="\u179B\u17C1\u1781\u1791\u17BC\u179A\u179F\u17D0\u1796\u17D2\u1791" [(value)]="phone"></app-base-input>
                </div>
                <div class="col-md-6">
                    <app-base-input placeholder="\u17A2\u17CA\u17B8\u1798\u17C9\u17C2\u179B" label="\u17A2\u17CA\u17B8\u1798\u17C9\u17C2\u179B" [(value)]="email"></app-base-input>
                </div>
                <div class="col-md-6">
                    <app-base-input placeholder="\u1791\u17B8\u1780\u1793\u17D2\u179B\u17C2\u1784\u1780\u17C6\u178E\u17BE\u178F" label="\u1791\u17B8\u1780\u1793\u17D2\u179B\u17C2\u1784\u1780\u17C6\u178E\u17BE\u178F" [(value)]="birthPlace"></app-base-input>
                </div>
                <div class="col-md-6">
                    <app-base-input placeholder="\u17A2\u17B6\u179F\u1799\u178A\u17D2\u178B\u17B6\u1793\u1794\u1785\u17D2\u1785\u17BB\u1794\u17D2\u1794\u1793\u17D2\u1793" label="\u17A2\u17B6\u179F\u1799\u178A\u17D2\u178B\u17B6\u1793\u1794\u1785\u17D2\u1785\u17BB\u1794\u17D2\u1794\u1793\u17D2\u1793" [(value)]="address"></app-base-input>
                </div>
                <div class="col-md-6">
                    <app-base-input placeholder="\u1795\u17D2\u179F\u17C1\u1784\u17D7" label="\u1795\u17D2\u179F\u17C1\u1784\u17D7" [(value)]="other"></app-base-input>
                </div>
            </div>
        </div>
    </div>
  `,
    styles: [`
    :host { display: block; }
  `]
})
export class ApplicantFormComponent implements OnChanges {
    @Input() isSelection = true;
    @Input() formData: any = null;

    applicant = '2';

    // Form field signals
    nameKm = signal('');
    nameEn = signal('');
    gender = '';
    nationality = '';
    identityNumber = signal('');
    occupation = '';
    phone = signal('');
    email = signal('');
    birthPlace = signal('');
    address = signal('');
    other = signal('');

    applicantOptions = [
        { value: '1', text: '\u179F\u17BB\u1781 \u179F\u17C5' },
        { value: '2', text: '\u1795\u17D2\u179F\u17C1\u1784\u1791\u17C0\u178F' },
    ];

    genderOptions = [
        { value: 'Male', text: '\u1794\u17D2\u179A\u17BB\u179F' },
        { value: 'Female', text: '\u179F\u17D2\u179A\u17B8' }
    ];

    nationalityOptions = [
        { value: 'Khmer', text: '\u1781\u17D2\u1798\u17C2\u179A' },
        { value: 'Other', text: '\u1795\u17D2\u179F\u17C1\u1784\u1791\u17C0\u178F' }
    ];

    occupationOptions = [
        { value: 'Employee', text: '\u1794\u17BB\u1782\u17D2\u1782\u179B\u17B7\u1780' },
        { value: 'Business Owner', text: '\u1798\u17D2\u1785\u17B6\u179F\u17CB\u17A2\u17B6\u1787\u17B8\u179C\u1780\u1798\u17D2\u1798' },
        { value: 'Other', text: '\u1795\u17D2\u179F\u17C1\u1784\u1791\u17C0\u178F' }
    ];

    ngOnChanges(changes: SimpleChanges): void {
        if (changes['formData']) {
            const data = this.formData;
            if (data) {
                this.nameKm.set(data.name_km || '');
                this.nameEn.set(data.name_en || '');
                this.gender = data.gender || '';
                this.nationality = data.nationality || '';
                this.identityNumber.set(data.identity_number || '');
                this.occupation = data.position || data.occupation || '';
                this.phone.set(data.personal_phone || data.phone || '');
                this.email.set(data.personal_email || data.email || '');
                this.birthPlace.set(data.birth_place || '');
                this.address.set(data.current_address || '');
                this.other.set(data.other || '');
            } else {
                this.nameKm.set('');
                this.nameEn.set('');
                this.gender = '';
                this.nationality = '';
                this.identityNumber.set('');
                this.occupation = '';
                this.phone.set('');
                this.email.set('');
                this.birthPlace.set('');
                this.address.set('');
                this.other.set('');
            }
        }
    }
}
