const path = require('path');

const content = `<div class="page-fadeInUp">
    <!-- Header -->
    <div class="d-flex flex-column flex-md-row align-items-md-center justify-content-between mb-4 gap-3">
        <h3 class="fw-bold mb-0 text-default">\u17C2\u179A\u17C0\u1794\u1780\u17D2\u179A\u1784\u1796\u17B6\u1780\u17D2\u1799\u179F\u17D2\u1793\u17BE\u179F\u17BB\u17C6</h3>
        <div class="d-flex align-items-center gap-2">
            <div style="min-width: 250px;">
                <app-base-select-option [options]="formattedServiceOptions()" [ngModel]="selectedServiceId()"
                    (ngModelChange)="onServiceChange($event)" placeholder="\u1787\u17D2\u179A\u17BE\u179F\u179A\u17BE\u179F\u1794\u17D2\u179A\u1797\u17C1\u1791\u179F\u17C1\u179C\u17B6">
                </app-base-select-option>
            </div>
            <app-base-button (btnClick)="openRequestModal()" variant="primary">
                <span class="me-2"><i class="bi bi-plus-square"></i></span>
                \u179F\u17D2\u1793\u17BE\u179F\u17BB\u17C6\u1790\u17D2\u1798\u17B8
            </app-base-button>
        </div>
    </div>

    <!-- Stat Cards -->
    <div class="row g-3 mb-3">
        <div class="col-6 col-lg-3">
            <app-base-stat-card title="\u1796\u17B6\u1780\u17D2\u1799\u179F\u17D2\u1793\u17BE\u179F\u17BB\u17C6\u179F\u179A\u17BB\u1794" [value]="appStore.statValues().total"
                icon="bi-file-earmark-text" variant="primary" [isLoading]="appStore.isLoading()">
            </app-base-stat-card>
        </div>
        <div class="col-6 col-lg-3">
            <app-base-stat-card title="\u1780\u17C6\u1796\u17BB\u1784\u178F\u17D2\u179A\u17BD\u178F\u1796\u17B7\u1793\u17B7\u178F\u17D2\u1799" [value]="appStore.statValues().pending"
                icon="bi-hourglass-split" variant="warning" [isLoading]="appStore.isLoading()">
            </app-base-stat-card>
        </div>
        <div class="col-6 col-lg-3">
            <app-base-stat-card title="\u1794\u17B6\u1793\u17A2\u1793\u17BB\u1798\u17D0\u178F" [value]="appStore.statValues().approved"
                icon="bi-check-circle" variant="success" [isLoading]="appStore.isLoading()">
            </app-base-stat-card>
        </div>
        <div class="col-6 col-lg-3">
            <app-base-stat-card title="\u1794\u178C\u17B7\u179F\u17C1\u1792" [value]="appStore.statValues().rejected"
                icon="bi-x-circle" variant="danger" [isLoading]="appStore.isLoading()">
            </app-base-stat-card>
        </div>
    </div>

    <!-- Filter -->
    <app-base-filter [filters]="filterConfig()" [modelValue]="appStore.filters()"
        (modelValueChange)="onFilterChange($event)" [search]="appStore.search()" (searchChange)="onSearchChange($event)"
        (reset)="onResetFilters()"
        placeholder="\u179F\u17D2\u179C\u17C2\u1784\u179A\u1780\u179B\u17C1\u1781\u179F\u17C6\u1782\u17B6\u179B\u17CB, \u1788\u17D2\u1798\u17C4\u17C7\u17A2\u17D2\u1793\u1780\u179F\u17D2\u1793\u17BE\u179F\u17BB\u17C6...">
    </app-base-filter>

    <!-- Table -->
    <app-base-table [isLoading]="appStore.isLoading()" [columns]="columns" [items]="appStore.applicationForms()"
        [columnFormatters]="columnFormatters">
    </app-base-table>

    <!-- Multi-step Modal -->
    <app-base-modal [(isOpen)]="showModal" [title]="selectedServiceName" size="xl">
        <div class="stepper-container">
            <!-- Stepper Header -->
            <div class="stepper-header mb-4 px-2">
                <div class="stepper-track d-flex justify-content-center">
                    <div *ngFor="let step of currentSteps; let idx = index"
                        class="stepper-step flex-fill d-flex flex-column align-items-center"
                        [class.active]="currentStep() === idx" [class.completed]="currentStep() > idx">
                        <div class="step-indicator position-relative z-1 mb-2">
                            <div
                                class="step-circle d-flex align-items-center justify-content-center rounded-circle border border-2 bg-white fw-bold">
                                <i *ngIf="currentStep() > idx" class="bi bi-check-lg text-success"></i>
                                <span *ngIf="currentStep() <= idx">{{ idx + 1 }}</span>
                            </div>
                        </div>
                        <div class="step-label small fw-medium text-center">{{ step.label }}</div>
                    </div>
                </div>
            </div>

            <!-- Step Content -->
            <div class="step-content py-3 border-top mt-2" style="min-height: 400px;">
                <!-- Import Permit Flow (ID 1) -->
                <ng-container *ngIf="selectedServiceId() === 1">
                    <app-general-form *ngIf="currentStep() === 0"></app-general-form>
                    <app-applicant-form *ngIf="currentStep() === 1"></app-applicant-form>
                    <app-company-form *ngIf="currentStep() === 2"></app-company-form>
                    <app-exporter-form *ngIf="currentStep() === 3"></app-exporter-form>
                    <app-document-form *ngIf="currentStep() === 4"></app-document-form>
                    <app-attach-form *ngIf="currentStep() === 5"></app-attach-form>
                </ng-container>

                <!-- Certificate Flow (Others) -->
                <ng-container *ngIf="selectedServiceId() !== 1">
                    <app-applicant-form *ngIf="currentStep() === 0"></app-applicant-form>
                    <app-company-form *ngIf="currentStep() === 1"></app-company-form>
                    <app-document-form *ngIf="currentStep() === 2"></app-document-form>
                </ng-container>
            </div>
        </div>

        <!-- Footer projected into modal-footer -->
        <ng-template #footer>
            <div class="d-flex w-100 gap-2">
                <app-base-button *ngIf="currentStep() > 0" variant="secondary" (btnClick)="prevStep()" class="px-4">
                    <i class="bi bi-arrow-left me-1"></i> \u1790\u1799\u1780\u17D2\u179A\u17C4\u1799
                </app-base-button>
                <div class="flex-grow-1"></div>
                <div class="d-flex gap-2">
                    <app-base-button *ngIf="currentStep() < currentSteps.length - 1" variant="primary"
                        (btnClick)="nextStep()" class="px-4">
                        \u1794\u1793\u17D2\u1791\u17B6\u1794\u17CB <i class="bi bi-arrow-right ms-1"></i>
                    </app-base-button>

                    <app-base-button *ngIf="currentStep() === currentSteps.length - 1" variant="primary"
                        (btnClick)="handleSubmit()" [isLoading]="isSubmitting()" class="px-4">
                        \u1794\u1789\u17D2\u1787\u17BC\u1793\u1780\u17B6\u179A\u179F\u17D2\u1793\u17BE\u179F\u17BB\u17C6
                    </app-base-button>
                </div>
            </div>
        </ng-template>
    </app-base-modal>
</div>
`;

const filepath = path.join('d:', 'MPTC', 'testing', 'e-registration-angular', 'src', 'app', 'features', 'customer', 'application-form', 'application-form.component.html');
fs.writeFileSync(filepath, content, 'utf8');
console.log('File written successfully!');
