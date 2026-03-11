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
    <div class="row g-3 mb-3">
        <div class="col-12">
            <app-base-select-option label="គ្រឿងសម្ភារៈបរិក្ខារវិទ្យុគមនាគមន៍" placeholder="Radiocommunication Equipment" [options]="equipmentOptions"></app-base-select-option>
        </div>
        
        <div class="col-12">
            <label class="form-label text-default small fw-medium">បញ្ជីផលិតផល</label>
            <app-base-table [columns]="columns" [items]="productItems" [isLoading]="false" [isAction]="false"></app-base-table>
        </div>
        
        <div class="col-md-6">
            <app-base-select-option label="នាំចូលតាមរយៈ" placeholder="Import Through" [options]="importThroughOptions"></app-base-select-option>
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

    equipmentOptions = [
        { value: 'Mobile Phone', text: 'ទូរស័ព្ទចល័ត' },
        { value: 'Radio Transceiver', text: 'វិទ្យុទាក់ទង' },
        { value: 'Router/Switch', text: 'ឧបករណ៍បណ្តាញ' }
    ];

    importThroughOptions = [
        { value: 'Phnom Penh Airport', text: 'អាកាសយានដ្ឋានអន្តរជាតិភ្នំពេញ' },
        { value: 'Sihanoukville Port', text: 'កំពង់ផែស្វយ័តក្រុងព្រះសីហនុ' },
        { value: 'Bavet Border', text: 'ច្រកព្រំដែនបាវិត' }
    ];

    productItems = [
        { no: 1, product_name: 'iPhone 15 Pro Max ជាមួយអង្គចងចាំ 512GB ពណ៌ខ្មៅ រចនាឡើងដោយក្រុមហ៊ុន Apple ផលិតនៅប្រទេសចិន គុណភាពខ្ពស់បំផុត និងមានការធានាត្រឹមត្រូវលំដាប់ថ្នាក់អន្តរជាតិ (International Warranty)', model: 'A3106', brand: 'Apple', origin: 'China', quantity: 100, unit: 'គ្រឿង', net_weight: 22.1, net_weight_unit: 'kg', gross_weight: 25.5, gross_weight_unit: 'kg', price: '119,900', ta: 'Yes' },
        { no: 2, product_name: 'Galaxy S24 Ultra ជាមួយអេក្រង់ទំហំធំ ៨អុីង បំពាក់មកជាមួយប៊ិក S Pen មានសមត្ថភាពអាចសរសេរអក្សរ និងគូររូបបានយ៉ាងងាយស្រួលនៅលើអេក្រង់ដោយផ្ទាល់', model: 'SM-S928B', brand: 'Samsung', origin: 'Vietnam', quantity: 50, unit: 'គ្រឿង', net_weight: 11.6, net_weight_unit: 'kg', gross_weight: 13.0, gross_weight_unit: 'kg', price: '64,950', ta: 'Yes' },
        { no: 3, product_name: 'ឧបករណ៍បណ្តាញ Cisco Catalyst 9300 កុងតាក់បណ្តាញសម្រាប់សហគ្រាសធុនធំ ជាមួយនឹងសមត្ថភាពបញ្ជូនទិន្នន័យលឿនរហ័ស និងសុវត្ថិភាពខ្ពស់', model: 'C9300-48P', brand: 'Cisco', origin: 'USA', quantity: 10, unit: 'គ្រឿង', net_weight: 75.0, net_weight_unit: 'kg', gross_weight: 85.0, gross_weight_unit: 'kg', price: '45,000', ta: 'No' },
    ];
}
