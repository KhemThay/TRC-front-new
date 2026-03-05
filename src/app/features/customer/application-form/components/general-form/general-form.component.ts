import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { BaseInputComponent } from '../../../../../shared/components/base-input/base-input.component';
import { BaseSelectOptionComponent } from '../../../../../shared/components/base-select-option/base-select-option.component';
import { BaseTableComponent } from '../../../../../shared/components/base-table/base-table.component';

@Component({
    selector: 'app-general-form',
    standalone: true,
    imports: [CommonModule, FormsModule, BaseInputComponent, BaseSelectOptionComponent, BaseTableComponent],
    template: `
    <div class="row g-3">
        <div class="col-12">
            <app-base-select-option label="គ្រឿងសម្ភារៈបរិក្ខារវិទ្យុគមនាគមន៍" placeholder="Radiocommunication Equipment"></app-base-select-option>
        </div>
        
        <div class="col-12">
            <label class="form-label text-default small fw-medium">បញ្ជីផលិតផល</label>
            <app-base-table [columns]="columns" [items]="[]" [isLoading]="false" [isAction]="false"></app-base-table>
        </div>
        
        <div class="col-md-6">
            <app-base-select-option label="នាំចូលតាមរយៈ" placeholder="Import Through"></app-base-select-option>
        </div>
        
        <div class="col-md-6">
            <app-base-input label="លេខអត្តសញ្ញាណកម្មអាករលើតម្លៃបន្ថែម (VAT Number)" placeholder="VAT Number"></app-base-input>
        </div>
    </div>
  `,
    styles: [`
    :host { display: block; }
  `]
})
export class GeneralFormComponent {
    columns = [
        { key: 'no', label: 'ល.រ' },
        { key: 'product_name', label: 'នាមករណ៍ផលិតផល' },
        { key: 'model', label: 'លេខម៉ូដែល' },
        { key: 'brand', label: 'ពាណិជ្ជសញ្ញា' },
        { key: 'origin', label: 'ប្រទេសផលិត' },
        { key: 'quantity', label: 'ចំនួន' },
        { key: 'unit', label: 'ឯកតា' },
        { key: 'net_weight', label: 'ទម្ងន់​សុទ្ធ' },
        { key: 'net_weight_unit', label: 'ឯកតាទម្ងន់សុទ្ធ' },
        { key: 'gross_weight', label: 'ទម្ងន់សរុប' },
        { key: 'gross_weight_unit', label: 'ឯកតាទម្ងន់សរុប' },
        { key: 'price', label: 'តម្លៃ (USD)' },
        { key: 'ta', label: 'TA' },
    ];
}
