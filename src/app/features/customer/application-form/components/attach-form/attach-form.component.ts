import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { BaseInputComponent } from '../../../../../shared/components/base-input/base-input.component';
import { BaseButtonComponent } from '../../../../../shared/components/base-button/base-button.component';

interface AttachItem {
    number: string;
    date: string;
}

@Component({
    selector: 'app-attach-form',
    standalone: true,
    imports: [CommonModule, FormsModule, BaseInputComponent, BaseButtonComponent],
    template: `
    <div class="attach-container card p-3 d-flex flex-column gap-3">
        <!-- Invoice No Section -->
        <div class="attach-section">
            <div class="section-header d-flex justify-content-between align-items-center pb-2 border-bottom">
                <h6 class="section-title fw-bold mb-0 text-primary-custom">
                    <i class="bi bi-receipt me-2"></i>Invoice No
                </h6>
                <app-base-button variant="outline-primary" btnClass="btn-sm px-3 rounded-pill fw-medium" [isFullWidth]="false" (btnClick)="addInvoice()">
                    <i class="bi bi-plus-lg me-1"></i> បន្ថែម
                </app-base-button>
            </div>
            
            <div class="attach-items-wrapper">
                <div *ngFor="let item of invoices; let idx = index" class="attach-card position-relative mt-3 bg-opacity-10 transition-all">
                    <!-- Delete Button for arrays > 1 -->
                    <button *ngIf="invoices.length > 1" type="button" class="btn btn-sm btn-action-delete position-absolute" (click)="removeInvoice(idx)" title="លុបឯកសារ">
                        <i class="bi bi-trash3"></i>
                    </button>
                    
                    <div class="row g-3">
                        <div class="col-md-7">
                            <app-base-input [(value)]="item.number" placeholder="បញ្ចូលលេខ Invoice" label="Invoice No" [required]="true"></app-base-input>
                        </div>
                        <div class="col-md-5">
                            <app-base-input [(value)]="item.date" type="date" label="Issue Date" [required]="true"></app-base-input>
                        </div>
                    </div>
                </div>
            </div>
        </div>

        <!-- Packing List Section -->
        <div class="attach-section">
            <div class="section-header d-flex justify-content-between align-items-center pb-2 border-bottom">
                <h6 class="section-title fw-bold mb-0 text-primary-custom">
                    <i class="bi bi-box-seam me-2"></i>Packing List
                </h6>
                <app-base-button variant="outline-primary" btnClass="btn-sm px-3 rounded-pill fw-medium" [isFullWidth]="false" (btnClick)="addPackingList()">
                    <i class="bi bi-plus-lg me-1"></i> បន្ថែម
                </app-base-button>
            </div>
            
            <div class="attach-items-wrapper">
                <div *ngFor="let item of packingLists; let idx = index" class="attach-card position-relative mt-3 bg-opacity-10 transition-all">
                    <!-- Delete Button for arrays > 1 -->
                    <button *ngIf="packingLists.length > 1" type="button" class="btn btn-sm btn-action-delete position-absolute" (click)="removePackingList(idx)" title="លុបឯកសារ">
                        <i class="bi bi-trash3"></i>
                    </button>
                    
                    <div class="row g-3">
                        <div class="col-md-7">
                            <app-base-input [(value)]="item.number" placeholder="បញ្ចូលលេខ Packing List" label="Packing List" [required]="true"></app-base-input>
                        </div>
                        <div class="col-md-5">
                            <app-base-input [(value)]="item.date" type="date" label="Issue Date" [required]="true"></app-base-input>
                        </div>
                    </div>
                </div>
            </div>
        </div>

        <!-- Air Waybill Section -->
        <div class="attach-section">
            <div class="section-header mb-3 pb-2 border-bottom">
                <h6 class="section-title fw-bold mb-0 text-primary-custom">
                    <i class="bi bi-airplane me-2"></i>Air Waybill / Bill of Lading
                </h6>
            </div>
            <div class="attach-card">
                <div class="row g-3">
                    <div class="col-md-7">
                        <app-base-input [(value)]="airWaybill.number" placeholder="បញ្ចូលលេខ Air Waybill" label="Air Waybill / Bill of Lading" [required]="true"></app-base-input>
                    </div>
                    <div class="col-md-5">
                        <app-base-input [(value)]="airWaybill.date" type="date" label="Issue Date" [required]="true"></app-base-input>
                    </div>
                </div>
            </div>
        </div>
    </div>
  `,
    styles: [`
    :host { 
        display: block; 
    }
    
    .text-primary-custom {
        color: var(--primary) !important;
    }

    .btn-action-delete {
        top: 0.5rem;
        right: 0.5rem;
        color: var(--bs-danger);
        background: transparent;
        border: none;
        width: 32px;
        height: 32px;
        display: flex;
        align-items: center;
        justify-content: center;
        border-radius: 50%;
        transition: all 0.2s;
        z-index: 2;
    }

    .btn-action-delete:hover {
        background-color: rgba(220, 53, 69, 0.1);
        color: #b02a37;
    }

    .transition-all {
        transition: all 0.3s ease-in-out;
    }
  `]
})
export class AttachFormComponent {
    invoices: AttachItem[] = [{ number: '', date: this.getToday() }];
    packingLists: AttachItem[] = [{ number: '', date: this.getToday() }];
    airWaybill: AttachItem = { number: '', date: this.getToday() };

    private getToday(): string {
        return new Date().toISOString().split('T')[0];
    }

    addInvoice() {
        this.invoices.push({ number: '', date: this.getToday() });
    }

    removeInvoice(idx: number) {
        this.invoices.splice(idx, 1);
    }

    addPackingList() {
        this.packingLists.push({ number: '', date: this.getToday() });
    }

    removePackingList(idx: number) {
        this.packingLists.splice(idx, 1);
    }
}
