import { Component, OnInit, inject, computed, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ChairApplicationFormsService } from './application-forms.service';
import { BaseFilterComponent, FilterConfig } from '../../../shared/components/base-filter/base-filter.component';
import { BaseTableComponent } from '../../../shared/components/base-table/base-table.component';
import { BaseStatCardComponent } from '../../../shared/components/base-stat-card/base-stat-card.component';
import { StatusCellRendererComponent } from '../../../shared/components/status-cell-renderer/status-cell-renderer.component';
import { BaseSelectOptionComponent } from '../../../shared/components/base-select-option/base-select-option.component';

@Component({
    selector: 'app-chair-application-forms',
    standalone: true,
    imports: [
        CommonModule,
        FormsModule,
        BaseFilterComponent,
        BaseTableComponent,
        BaseStatCardComponent,
        BaseSelectOptionComponent
    ],
    templateUrl: './application-forms.component.html'
})
export class ApplicationFormsComponent implements OnInit {
    public appStore = inject(ChairApplicationFormsService);

    selectedServiceId = signal<number | null>(null);

    statusOptions = [
        { value: '', text: 'ស្ថានភាពទាំងអស់' },
        { value: 'Pending', text: 'កំពុងត្រួតពិនិត្យ' },
        { value: 'Approved', text: 'អនុម័ត' },
        { value: 'Rejected', text: 'បដិសេធ' },
    ];

    formattedServiceOptions = computed(() => {
        return this.appStore.services().map(s => ({ value: s.id, text: s.name_km }));
    });

    filterConfig = computed<FilterConfig[]>(() => [
        {
            key: 'status',
            type: 'select',
            placeholder: 'ស្ថានភាព',
            options: this.statusOptions,
        },
        {
            key: 'dateRange',
            type: 'daterange',
            placeholder: 'ចាប់ពីថ្ងៃទី - ដល់ថ្ងៃទី',
        },
    ]);

    columns = [
        { key: 'id', label: 'ល.រ' },
        { key: 'application_id', label: 'លេខសម្គាល់ពាក្រស្នើសុំ' },
        { key: 'companyName', label: 'ឈ្មោះក្រុមហ៊ុន' },
        { key: 'subject', label: 'ប្រធានបទ' },
        { key: 'request_date', label: 'កាលបរិច្ឆេទស្នើសុំ' },
        { key: 'current_status', label: 'ស្ថានភាពបច្ចុប្បន្ន' },
    ];

    columnFormatters = {
        companyName: (item: any) => item?.company_id?.name_km || 'N/A',
        subject: (item: any) => item?.subject?.name_km || 'N/A',
        request_date: (item: any) => this.formatDate(item.request_date),
    };

    customRenderers = {
        current_status: StatusCellRendererComponent
    };

    ngOnInit() {
        this.appStore.fetchApplicationForms();
        this.appStore.fetchServices().then(() => {
            const services = this.appStore.services();
            if (services.length > 0 && !this.selectedServiceId()) {
                this.onServiceChange(services[0].id);
            }
        });
    }

    onServiceChange(serviceId: any) {
        this.selectedServiceId.set(serviceId);
        this.appStore.filters.update(f => ({ ...f, serviceId }));
    }

    getAppFormActions = (item: any) => {
        return [
            {
                label: 'ពិនិត្យមើល',
                icon: 'bi bi-eye',
                onClick: () => {
                    console.log('Review application:', item);
                }
            },
            {
                label: 'អនុម័ត',
                icon: 'bi bi-check-circle text-success',
                onClick: () => {
                    console.log('Approve application:', item);
                }
            },
            {
                label: 'បដិសេធ',
                icon: 'bi bi-x-circle text-danger',
                onClick: () => {
                    console.log('Reject application:', item);
                }
            }
        ];
    };

    onFilterChange(filters: any) {
        this.appStore.filters.update(f => ({ ...f, ...filters }));
    }

    onSearchChange(search: string) {
        this.appStore.search.set(search);
    }

    onResetFilters() {
        this.appStore.resetFilters();
    }

    private formatDate(dateStr: string) {
        if (!dateStr) return 'N/A';
        const d = new Date(dateStr);
        return d.toLocaleDateString('km-KH');
    }
}
