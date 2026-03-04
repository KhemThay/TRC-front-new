import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { BaseInputComponent } from '../../../../../shared/components/base-input/base-input.component';
import { BaseSelectOptionComponent } from '../../../../../shared/components/base-select-option/base-select-option.component';

@Component({
    selector: 'app-exporter-form',
    standalone: true,
    imports: [CommonModule, FormsModule, BaseInputComponent, BaseSelectOptionComponent],
    template: `
    <div class="card p-3 shadow-none border">
        <div class="row g-3">
            <div class="col-md-6">
                <app-base-input label="ឈ្មោះអ្នកនាំចេញ" placeholder="ឈ្មោះអ្នកនាំចេញ (Exporter Name)"></app-base-input>
            </div>
            <div class="col-md-6">
                <app-base-input label="លេខអត្តសញ្ញាណពន្ធ" placeholder="លេខអត្តសញ្ញាណពន្ធ (TIN)"></app-base-input>
            </div>
            <div class="col-md-12">
                <app-base-input label="អាសយដ្ឋានទី ១" placeholder="អាសយដ្ឋានទី ១ (Address Line 1)"></app-base-input>
            </div>
            <div class="col-md-6">
                <app-base-input label="អាសយដ្ឋានទី ២" placeholder="អាសយដ្ឋានទី ២ (Address Line 2)"></app-base-input>
            </div>
            <div class="col-md-6">
                <app-base-input label="អាសយដ្ឋានទី ៣" placeholder="អាសយដ្ឋានទី ៣ (Address Line 3)"></app-base-input>
            </div>
            <div class="col-md-6">
                <app-base-select-option label="ប្រទេសអ្នកនាំចេញ" placeholder="ប្រទេសអ្នកនាំចេញ (Exporter Country)" [options]="countryOptions"></app-base-select-option>
            </div>
        </div>
    </div>
  `,
    styles: [`
    :host { display: block; }
  `]
})
export class ExporterFormComponent {
    countryOptions = [
        { value: 'China', text: 'ចិន (China)' },
        { value: 'Japan', text: 'ជប៉ុន (Japan)' },
        { value: 'South Korea', text: 'កូរ៉េខាងត្បូង (South Korea)' },
        { value: 'Thailand', text: 'ថៃ (Thailand)' },
        { value: 'Vietnam', text: 'វៀតណាម (Vietnam)' },
        { value: 'USA', text: 'អាមេរិក (USA)' },
        { value: 'Germany', text: 'អាល្លឺម៉ង់ (Germany)' },
        { value: 'Singapore', text: 'សិង្ហបុរី (Singapore)' },
        { value: 'Malaysia', text: 'ម៉ាឡេស៊ី (Malaysia)' },
        { value: 'Other', text: 'ផ្សេងទៀត (Other)' },
    ];
}
