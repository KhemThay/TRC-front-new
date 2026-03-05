import { Component, OnInit, inject, computed, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { EmployeeService } from './employee.service';
import { BaseFilterComponent, FilterConfig } from '../../../shared/components/base-filter/base-filter.component';
import { BaseTableComponent } from '../../../shared/components/base-table/base-table.component';
import { BaseButtonComponent } from '../../../shared/components/base-button/base-button.component';
import { BaseModalComponent } from '../../../shared/components/base-modal/base-modal.component';
import { ApplicantFormComponent } from '../application-form/components/applicant-form/applicant-form.component';

@Component({
    selector: 'app-customer-employee',
    standalone: true,
    imports: [
        CommonModule,
        BaseFilterComponent,
        BaseTableComponent,
        BaseButtonComponent,
        BaseModalComponent,
        ApplicantFormComponent
    ],
    templateUrl: './employee.component.html',
    styleUrls: ['./employee.component.css']
})
export class EmployeeComponent implements OnInit {
    public employeeStore = inject(EmployeeService);

    activeTab = computed(() => this.employeeStore.activeTab());
    showModal = signal(false);
    isSaving = signal(false);
    editingItem = signal<any>(null);
    modalTitle = signal('បន្ថែមបុគ្គលិកថ្មី');

    tabs = computed(() => {
        const all = this.employeeStore.getAllEmployees();
        const male = all.filter(e => e.gender === 'Male').length;
        const female = all.filter(e => e.gender === 'Female').length;
        return [
            { label: 'បុគ្គលិកសរុប', value: 'all', count: all.length },
            { label: 'ប្រុស', value: 'Male', count: male },
            { label: 'ស្រី', value: 'Female', count: female }
        ];
    });

    onTabChange(tab: string) {
        this.employeeStore.activeTab.set(tab);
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
        { key: 'name_km', label: 'ឈ្មោះជាខ្មែរ' },
        { key: 'name_en', label: 'ឈ្មោះជាឡាតាំង' },
        { key: 'gender', label: 'ភេទ' },
        { key: 'position', label: 'មុខតំណែង' },
        { key: 'identity_type', label: 'ប្រភេទអត្តសញ្ញាណ' },
        { key: 'identity_number', label: 'លេខអត្តសញ្ញាណ' },
        { key: 'personal_phone', label: 'លេខទូរស័ព្ទ' },
        { key: 'personal_email', label: 'អ៊ីម៉ែល' },
    ];

    ngOnInit() {
        this.employeeStore.fetchEmployee();
    }

    onCreate() {
        this.editingItem.set(null);
        this.modalTitle.set('បន្ថែមបុគ្គលិកថ្មី');
        this.showModal.set(true);
    }

    getEmployeeActions = (item: any) => [
        {
            label: 'កែប្រែ',
            icon: 'bi bi-pencil-square',
            onClick: () => {
                this.editingItem.set(item);
                this.modalTitle.set('កែប្រែបុគ្គលិក');
                this.showModal.set(true);
            }
        },
        {
            label: 'លុប',
            icon: 'bi bi-trash',
            danger: true,
            onClick: () => {
                console.log('Delete employee:', item);
            }
        }
    ];

    handleSubmit() {
        this.isSaving.set(true);
        setTimeout(() => {
            this.isSaving.set(false);
            this.closeModal();
            this.employeeStore.fetchEmployee();
        }, 1000);
    }

    closeModal() {
        this.showModal.set(false);
    }

    onFilterChange(filters: any) {
        this.employeeStore.filters.set(filters);
    }

    onSearchChange(search: string) {
        this.employeeStore.search.set(search);
    }

    onResetFilters() {
        this.employeeStore.resetFilters();
    }
}
