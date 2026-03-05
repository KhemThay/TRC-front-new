import { Component, OnInit, inject, computed, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ApplicationFormService } from './application-form.service';
import { BaseFilterComponent, FilterConfig } from '../../../shared/components/base-filter/base-filter.component';
import { BaseTableComponent } from '../../../shared/components/base-table/base-table.component';
import { BaseButtonComponent } from '../../../shared/components/base-button/base-button.component';
import { BaseModalComponent } from '../../../shared/components/base-modal/base-modal.component';
import { BaseStatCardComponent } from '../../../shared/components/base-stat-card/base-stat-card.component';
import { BaseSelectOptionComponent } from '../../../shared/components/base-select-option/base-select-option.component';

// Form Steps
import { GeneralFormComponent } from './components/general-form/general-form.component';
import { ApplicantFormComponent } from './components/applicant-form/applicant-form.component';
import { CompanyFormComponent } from './components/company-form/company-form.component';
import { ExporterFormComponent } from './components/exporter-form/exporter-form.component';
import { AttachFormComponent } from './components/attach-form/attach-form.component';
import { DocumentFormComponent } from './components/document-form/document-form.component';

@Component({
    selector: 'app-application-form',
    standalone: true,
    imports: [
        CommonModule,
        FormsModule,
        BaseFilterComponent,
        BaseTableComponent,
        BaseButtonComponent,
        BaseModalComponent,
        BaseStatCardComponent,
        BaseSelectOptionComponent,
        GeneralFormComponent,
        ApplicantFormComponent,
        CompanyFormComponent,
        ExporterFormComponent,
        AttachFormComponent,
        DocumentFormComponent
    ],
    templateUrl: './application-form.component.html',
    styleUrls: ['./application-form.component.css']
})
export class ApplicationFormComponent implements OnInit {
    public appStore = inject(ApplicationFormService);

    showModal = signal(false);
    currentStep = signal(0);
    isSubmitting = signal(false);

    // Workflow definitions
    importSteps = [
        { label: '\u1796\u17D0\u178F\u17CC\u1798\u17B6\u1793\u1791\u17BC\u1791\u17C5' },
        { label: '\u1796\u17D0\u178F\u17CC\u1798\u17B6\u1793\u17A2\u17D2\u1793\u1780\u179F\u17D2\u1793\u17BE\u179F\u17BB\u17C6' },
        { label: '\u1796\u17D0\u178F\u17CC\u1798\u17B6\u1793\u1780\u17D2\u179A\u17BB\u1798\u17A0\u17CA\u17BB\u1793' },
        { label: '\u1796\u17D0\u178F\u17CC\u1798\u17B6\u1793\u17A2\u17D2\u1793\u1780\u1793\u17B6\u17C6\u1785\u17BE\u1789' },
        { label: '\u17AF\u1780\u179F\u17B6\u179A\u178F\u1798\u17D2\u179A\u17BC\u179C' },
        { label: '\u17AF\u1780\u179F\u17B6\u179A\u1797\u17D2\u1787\u17B6\u1794\u17CB' }
    ];

    certificateSteps = [
        { label: '\u1796\u17D0\u178F\u17CC\u1798\u17B6\u1793\u17A2\u17D2\u1793\u1780\u179F\u17D2\u1793\u17BE\u179F\u17BB\u17C6' },
        { label: '\u1796\u17D0\u178F\u17CC\u1798\u17B6\u1793\u1780\u17D2\u179A\u17BB\u1798\u17A0\u17CA\u17BB\u1793' },
        { label: '\u17AF\u1780\u179F\u17B6\u179A\u1797\u17D2\u1787\u17B6\u1794\u17CB' }
    ];

    selectedServiceId = signal<number | null>(null);

    statusOptions = [
        { value: '', text: '\u179F\u17D2\u1790\u17B6\u1793\u1797\u17B6\u1796\u1791\u17B6\u17C6\u1784\u17A2\u179F\u17CB' },
        { value: 'Pending', text: '\u1780\u17C6\u1796\u17BB\u1784\u178F\u17D2\u179A\u17BD\u178F\u1796\u17B7\u1793\u17B7\u178F\u17D2\u1799' },
        { value: 'Approved', text: '\u1794\u17B6\u1793\u17A2\u1793\u17BB\u1798\u17D0\u178F' },
        { value: 'Rejected', text: '\u1794\u178C\u17B7\u179F\u17C1\u1792' },
    ];

    onServiceChange(serviceId: any) {
        this.selectedServiceId.set(serviceId);
        this.appStore.filters.update(f => ({ ...f, serviceId }));
    }

    get currentSteps() {
        return this.selectedServiceId() === 1 ? this.importSteps : this.certificateSteps;
    }

    get selectedServiceName() {
        const service = this.appStore.services().find(s => s.id === this.selectedServiceId());
        return service?.name_km || '\u179F\u17D2\u1793\u17BE\u179F\u17BB\u17C6\u1791\u1798\u17D2\u179A\u1784\u17CB\u1794\u17C2\u1794\u1794\u1791';
    }

    formattedServiceOptions = computed(() => {
        return this.appStore.services().map(s => ({ value: s.id, text: s.name_km }));
    });

    filterConfig = computed<FilterConfig[]>(() => [
        {
            key: 'status',
            type: 'select',
            placeholder: '\u179F\u17D2\u1790\u17B6\u1793\u1797\u17B6\u1796\u1791\u17B6\u17C6\u1784\u17A2\u179F\u17CB',
            options: this.statusOptions,
        },
        {
            key: 'dateRange',
            type: 'daterange',
            placeholder: '\u1785\u17B6\u1794\u17CB\u1796\u17B8\u1790\u17D2\u1784\u17C3 - \u178A\u179B\u17CB\u1790\u17D2\u1784\u17C3',
        },
    ]);

    columns = [
        { key: 'id', label: '\u179B.\u179A' },
        { key: 'application_id', label: '\u179B\u17C1\u1781\u179F\u1798\u17D2\u1782\u17B6\u179B\u17CB\u1796\u17B6\u1780\u17D2\u179A\u179F\u17D2\u1793\u17BE\u179F\u17BB\u17C6' },
        { key: 'nameOfApplicant', label: '\u1788\u17D2\u1798\u17C4\u17C7\u17A2\u17D2\u1793\u1780\u179F\u17D2\u1793\u17BE\u179F\u17BB\u17C6' },
        { key: 'companyName', label: '\u1780\u17D2\u179A\u17BB\u1798\u17A0\u17CA\u17B7\u1793\u17A2\u178F\u17B7\u1790\u17B7\u1787\u1793' },
        { key: 'subject', label: '\u1794\u17D2\u179A\u1792\u17B6\u1793\u1794\u1791' },
        { key: 'request_date', label: '\u1780\u17B6\u179B\u1794\u179A\u17B7\u1785\u17D2\u1786\u17C1\u1791\u179F\u17D2\u1793\u17BE\u179F\u17BB\u17C6' },
        { key: 'current_status', label: '\u179F\u17D2\u1790\u17B6\u1793\u1797\u17B6\u1796\u1794\u1785\u17D2\u1785\u17BB\u1794\u17D2\u1794\u1793\u17D2\u1793' },
        { key: 'comment', label: '\u1798\u178F\u17B7\u1799\u17C4\u1794\u179B\u17CB' },
        { key: 'duty', label: '\u179F\u17D2\u1790\u17B6\u1793\u1797\u17B6\u1796\u17A2\u1793\u17BB\u1798\u17D0\u178F' },
    ];

    columnFormatters = {
        nameOfApplicant: (item: any) => item?.applicant_id?.name_km || 'N/A',
        companyName: (item: any) => item?.company_id?.name_km || 'N/A',
        subject: (item: any) => item?.subject?.name_km || 'N/A',
        request_date: (item: any) => this.formatDate(item.request_date),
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

    getAppFormActions = (item: any) => {
        if (this.selectedServiceId() === 1) {
            return [
                {
                    label: 'View Application',
                    icon: 'bi bi-eye',
                    onClick: () => {
                        console.log('View application:', item);
                    }
                },
                {
                    label: 'Application Certificate Payment',
                    icon: 'bi bi-credit-card',
                    onClick: () => {
                        console.log('Application certificate payment:', item);
                    }
                },
                {
                    label: 'Certificate Payment Invoice',
                    icon: 'bi bi-receipt',
                    onClick: () => {
                        console.log('Certificate payment invoice:', item);
                    }
                },
                {
                    label: 'Certificate Payment Receipt',
                    icon: 'bi bi-receipt-cutoff',
                    onClick: () => {
                        console.log('Certificate payment receipt:', item);
                    }
                },
                {
                    label: 'Download Permits',
                    icon: 'bi bi-download',
                    onClick: () => {
                        console.log('Download permits:', item);
                    }
                },
                {
                    label: 'Check Status',
                    icon: 'bi bi-clock-history',
                    onClick: () => {
                        console.log('Check status:', item);
                    }
                }
            ];
        }

        // Service option 2 (and other services)
        return [
            {
                label: 'View Application',
                icon: 'bi bi-eye',
                onClick: () => {
                    console.log('View application:', item);
                }
            },
            {
                label: 'Certificate Payment Invoice',
                icon: 'bi bi-receipt',
                onClick: () => {
                    console.log('Certificate payment invoice:', item);
                }
            },
            {
                label: 'Application Request Payment',
                icon: 'bi bi-wallet2',
                onClick: () => {
                    console.log('Application request payment:', item);
                }
            },
            {
                label: 'Application Certificate Payment',
                icon: 'bi bi-credit-card',
                onClick: () => {
                    console.log('Application certificate payment:', item);
                }
            },
            {
                label: 'Form Payment Receipt',
                icon: 'bi bi-file-earmark-text',
                onClick: () => {
                    console.log('Form payment receipt:', item);
                }
            },
            {
                label: 'Certificate Payment Receipt',
                icon: 'bi bi-receipt-cutoff',
                onClick: () => {
                    console.log('Certificate payment receipt:', item);
                }
            },
            {
                label: 'Download Certificate',
                icon: 'bi bi-download',
                onClick: () => {
                    console.log('Download certificate:', item);
                }
            },
            {
                label: 'Check Status',
                icon: 'bi bi-clock-history',
                onClick: () => {
                    console.log('Check status:', item);
                }
            }
        ];
    };

    onFilterChange(filters: any) {
        this.appStore.filters.set({ ...filters, serviceId: this.selectedServiceId() });
    }

    onSearchChange(search: string) {
        this.appStore.search.set(search);
    }

    onResetFilters() {
        this.appStore.resetFilters();
        const services = this.appStore.services();
        if (services.length > 0) {
            this.onServiceChange(services[0].id);
        }
    }

    openRequestModal() {
        if (!this.selectedServiceId()) {
            const services = this.appStore.services();
            if (services.length > 0) {
                this.onServiceChange(services[0].id);
            }
        }
        this.currentStep.set(0);
        this.showModal.set(true);
    }

    nextStep() {
        if (this.currentStep() < this.currentSteps.length - 1) {
            this.currentStep.update(s => s + 1);
        }
    }

    prevStep() {
        if (this.currentStep() > 0) {
            this.currentStep.update(s => s - 1);
        }
    }

    handleSubmit() {
        this.isSubmitting.set(true);
        setTimeout(() => {
            this.isSubmitting.set(false);
            this.showModal.set(false);
            this.appStore.fetchApplicationForms();
        }, 1500);
    }

    private formatDate(dateStr: string) {
        if (!dateStr) return 'N/A';
        const d = new Date(dateStr);
        return d.toLocaleDateString('km-KH');
    }
}
