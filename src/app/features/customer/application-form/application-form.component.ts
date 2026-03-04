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
        { label: 'ព័ត៌មានទូទៅ' },
        { label: 'ព័ត៌មានអ្នកស្នើសុំ' },
        { label: 'ព័ត៌មានក្រុមហ៊ុន' },
        { label: 'ព័ត៌មានអ្នកនាំចេញ' },
        { label: 'ឯកសារតម្រូវ' },
        { label: 'ឯកសារភ្ជាប់' }
    ];

    certificateSteps = [
        { label: 'ព័ត៌មានអ្នកស្នើសុំ' },
        { label: 'ព័ត៌មានក្រុមហ៊ុន' },
        { label: 'ឯកសារភ្ជាប់' }
    ];

    selectedServiceId = signal<number | null>(null);

    statusOptions = [
        { value: '', text: 'ស្ថានភាពទាំងអស់' },
        { value: 'Pending', text: 'កំពុងត្រួតពិនិត្យ' },
        { value: 'Approved', text: 'បានអនុម័ត' },
        { value: 'Rejected', text: 'បដិសេធ' },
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
        return service?.name_km || 'ស្នើសុំទម្រង់បែបបទ';
    }

    formattedServiceOptions = computed(() => {
        return this.appStore.services().map(s => ({ value: s.id, text: s.name_km }));
    });

    filterConfig = computed<FilterConfig[]>(() => [
        {
            key: 'status',
            type: 'select',
            placeholder: 'ស្ថានភាពទាំងអស់',
            options: this.statusOptions,
        },
        {
            key: 'dateRange',
            type: 'daterange',
            placeholder: 'ចាប់ពីថ្ងៃ - ដល់ថ្ងៃ',
        },
    ]);

    columns = [
        { key: 'id', label: 'ល.រ' },
        { key: 'application_id', label: 'លេខសម្គាល់ពាក្រស្នើសុំ' },
        { key: 'nameOfApplicant', label: 'ឈ្មោះអ្នកស្នើសុំ' },
        { key: 'companyName', label: 'ក្រុមហ៊ិនអតិថិជន' },
        { key: 'subject', label: 'ប្រធានបទ' },
        { key: 'request_date', label: 'កាលបរិច្ឆេទស្នើសុំ' },
        { key: 'current_status', label: 'ស្ថានភាពបច្ចុប្បន្ន' },
        { key: 'comment', label: 'មតិយោបល់' },
        { key: 'duty', label: 'ស្ថានភាពអនុម័ត' },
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
