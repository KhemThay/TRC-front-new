import { Component, OnInit, inject, computed, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { AdminApplicationFormsService } from './application-forms.service';
import { BaseFilterComponent, FilterConfig } from '../../../shared/components/base-filter/base-filter.component';
import { BaseTableComponent } from '../../../shared/components/base-table/base-table.component';
import { BaseStatCardComponent } from '../../../shared/components/base-stat-card/base-stat-card.component';
import { StatusCellRendererComponent } from '../../../shared/components/status-cell-renderer/status-cell-renderer.component';
import { BaseSelectOptionComponent } from '../../../shared/components/base-select-option/base-select-option.component';

@Component({
    selector: 'app-admin-application-forms',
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
    public appStore = inject(AdminApplicationFormsService);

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
        { key: 'nameOfApplicant', label: 'ឈ្មោះអ្នកស្នើសុំ' },
        { key: 'companyName', label: 'ឈ្មោះក្រុមហ៊ុន' },
        { key: 'subject', label: 'ប្រធានបទ' },
        { key: 'request_date', label: 'កាលបរិច្ឆេទស្នើសុំ' },
        { key: 'current_status', label: 'ស្ថានភាពបច្ចុប្បន្ន' },
    ];

    columnFormatters = {
        nameOfApplicant: (item: any) => item?.applicant_id?.name_km || 'N/A',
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
        if (this.selectedServiceId() === 1) {
            return [
                {
                    label: 'View',
                    icon: 'bi bi-eye',
                    onClick: () => console.log('View:', item)
                },
                {
                    label: 'Check',
                    icon: 'bi bi-file-check',
                    onClick: () => console.log('Check:', item)
                },
                {
                    label: 'Approve',
                    icon: 'bi bi-check-circle',
                    onClick: () => console.log('Approve:', item)
                },
                {
                    label: 'Reject',
                    icon: 'bi bi-x-circle',
                    danger: true,
                    onClick: () => console.log('Reject:', item)
                },
                {
                    label: 'Certificate Payment Invoice',
                    icon: 'bi bi-receipt',
                    onClick: () => console.log('Certificate Payment Invoice:', item)
                },
                {
                    label: 'Certificate Payment Receipt',
                    icon: 'bi bi-file-earmark-text',
                    onClick: () => console.log('Certificate Payment Receipt:', item)
                },
                {
                    label: 'Check Status',
                    icon: 'bi bi-info-circle',
                    onClick: () => console.log('Check Status:', item)
                }
            ];
        } else if (this.selectedServiceId() === 2) {
            return [
                {
                    label: 'View Application',
                    icon: 'bi bi-eye',
                    onClick: () => console.log('View Application:', item)
                },
                {
                    label: 'Certificate Payment Invoice',
                    icon: 'bi bi-receipt',
                    onClick: () => console.log('Certificate Payment Invoice:', item)
                },
                {
                    label: 'Application Request Payment',
                    icon: 'bi bi-credit-card',
                    onClick: () => console.log('Application Request Payment:', item)
                },
                {
                    label: 'Application Certificate Payment',
                    icon: 'bi bi-credit-card-2-front',
                    onClick: () => console.log('Application Certificate Payment:', item)
                },
                {
                    label: 'Form Payment Receipt',
                    icon: 'bi bi-file-earmark-text',
                    onClick: () => console.log('Form Payment Receipt:', item)
                },
                {
                    label: 'Certificate Payment Receipt',
                    icon: 'bi bi-file-earmark-check',
                    onClick: () => console.log('Certificate Payment Receipt:', item)
                },
                {
                    label: 'Download Certificate',
                    icon: 'bi bi-download',
                    onClick: () => console.log('Download Certificate:', item)
                },
                {
                    label: 'Check Status',
                    icon: 'bi bi-info-circle',
                    onClick: () => console.log('Check Status:', item)
                }
            ];
        }

        return [
            {
                label: 'ពិនិត្យមើល',
                icon: 'bi bi-eye',
                onClick: () => {
                    console.log('Review application:', item);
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
