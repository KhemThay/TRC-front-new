import { Component, OnInit, inject, computed, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { CompanyService } from './company.service';
import { BaseFilterComponent, FilterConfig } from '../../../shared/components/base-filter/base-filter.component';
import { BaseTableComponent } from '../../../shared/components/base-table/base-table.component';
import { BaseButtonComponent } from '../../../shared/components/base-button/base-button.component';
import { BaseModalComponent } from '../../../shared/components/base-modal/base-modal.component';
import { CompanyFormComponent } from '../application-form/components/company-form/company-form.component';

@Component({
    selector: 'app-customer-company',
    standalone: true,
    imports: [
        CommonModule,
        BaseFilterComponent,
        BaseTableComponent,
        BaseButtonComponent,
        BaseModalComponent,
        CompanyFormComponent
    ],
    templateUrl: './company.component.html',
    styleUrls: ['./company.component.css']
})
export class CompanyComponent implements OnInit {
    public companyStore = inject(CompanyService);

    activeTab = computed(() => this.companyStore.activeTab());
    showModal = signal(false);
    isSaving = signal(false);
    editingItem = signal<any>(null);
    modalTitle = signal('បន្ថែមក្រុមហ៊ុនថ្មី');

    tabs = computed(() => {
        const all = this.companyStore.getAllCompanies();
        const withAddress = all.filter(c => c.capital_province || c.district || c.commune).length;
        return [
            { label: 'ក្រុមហ៊ុនសរុប', value: 'all', count: all.length },
            { label: 'មានអាសយដ្ឋាន', value: 'withAddress', count: withAddress }
        ];
    });

    onTabChange(tab: string) {
        this.companyStore.activeTab.set(tab);
    }

    filterConfig: FilterConfig[] = [
        {
            key: 'dateRange',
            type: 'daterange',
            placeholder: 'ចាប់ពីថ្ងៃ - ដល់ថ្ងៃ',
        }
    ];

    columns = [
        { key: 'id', label: 'ល.រ' },
        { key: 'name_km', label: 'ឈ្មោះក្រុមហ៊ុនជាភាសាខ្មែរ' },
        { key: 'name_en', label: 'ឈ្មោះក្រុមហ៊ុនជាភាសាឡាតាំង' },
        { key: 'phone', label: 'លេខទូរស័ព្ទ' },
        { key: 'email', label: 'អ៊ីម៉ែល' },
        { key: 'address', label: 'អាសយដ្ឋាន' },
    ];

    columnFormatters = {
        address: (item: any) => this.formatAddress(item) || 'មិនមានទិន្នន័យ',
    };

    ngOnInit() {
        this.companyStore.fetchCompanies();
    }

    onCreate() {
        this.editingItem.set(null);
        this.modalTitle.set('បន្ថែមក្រុមហ៊ុនថ្មី');
        this.showModal.set(true);
    }

    getCompanyActions = (item: any) => [
        {
            label: 'កែប្រែ',
            icon: 'bi bi-pencil-square',
            onClick: () => {
                this.editingItem.set(item);
                this.modalTitle.set('កែប្រែក្រុមហ៊ុន');
                this.showModal.set(true);
            }
        },
        {
            label: 'លុប',
            icon: 'bi bi-trash',
            danger: true,
            onClick: () => {
                console.log('Delete company:', item);
            }
        }
    ];

    formatAddress(item: any): string {
        if (!item) return '';
        const parts = [
            item.capital_province,
            item.district,
            item.commune,
            item.village,
            item.street_no,
            item.house_no
        ];
        return parts.filter(Boolean).join(', ');
    }

    onFilterChange(filters: any) {
        this.companyStore.filters.set(filters);
    }

    onSearchChange(search: string) {
        this.companyStore.search.set(search);
    }

    onResetFilters() {
        this.companyStore.resetFilters();
    }

    handleSubmit() {
        this.isSaving.set(true);
        setTimeout(() => {
            this.isSaving.set(false);
            this.showModal.set(false);
            this.companyStore.fetchCompanies();
        }, 1000);
    }
}
