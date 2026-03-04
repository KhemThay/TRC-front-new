import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { BaseInputComponent } from '../../../../../shared/components/base-input/base-input.component';

interface AttachItem {
    number: string;
    date: string;
}

@Component({
    selector: 'app-attach-form',
    standalone: true,
    imports: [CommonModule, FormsModule, BaseInputComponent],
    template: `
    <div class="attach-container">
        <!-- Invoice No Section -->
        <div class="attach-section mb-4">
            <div class="section-header d-flex justify-content-between align-items-center mb-3">
                <div class="section-title fw-bold">
                    <i class="bi bi-receipt me-2 text-primary"></i>
                    <span>Invoice No</span>
                </div>
                <button type="button" class="btn btn-sm btn-outline-primary" (click)="addInvoice()">
                    <i class="bi bi-plus-lg me-1"></i> បន្ថែមទៀត
                </button>
            </div>
            <div *ngFor="let item of invoices; let idx = index" class="attach-row p-3 border rounded mb-2">
                <div class="row g-3 align-items-end">
                    <div class="col-md-6">
                        <app-base-input [(value)]="item.number" placeholder="បញ្ចូលលេខ Invoice" label="Invoice No"></app-base-input>
                    </div>
                    <div class="col-md-5">
                        <app-base-input [(value)]="item.date" type="date" label="Issue Date"></app-base-input>
                    </div>
                    <div class="col-md-1 d-flex justify-content-center pb-2">
                        <button *ngIf="invoices.length > 1" type="button" class="btn btn-link text-danger p-0" (click)="removeInvoice(idx)" title="លុប">
                            <i class="bi bi-trash3 fs-5"></i>
                        </button>
                    </div>
                </div>
            </div>
        </div>

        <!-- Packing List Section -->
        <div class="attach-section mb-4">
            <div class="section-header d-flex justify-content-between align-items-center mb-3">
                <div class="section-title fw-bold">
                    <i class="bi bi-box-seam me-2 text-primary"></i>
                    <span>Packing List</span>
                </div>
                <button type="button" class="btn btn-sm btn-outline-primary" (click)="addPackingList()">
                    <i class="bi bi-plus-lg me-1"></i> បន្ថែមទៀត
                </button>
            </div>
            <div *ngFor="let item of packingLists; let idx = index" class="attach-row p-3 border rounded mb-2">
                <div class="row g-3 align-items-end">
                    <div class="col-md-6">
                        <app-base-input [(value)]="item.number" placeholder="បញ្ចូលលេខ Packing List" label="Packing List"></app-base-input>
                    </div>
                    <div class="col-md-5">
                        <app-base-input [(value)]="item.date" type="date" label="Issue Date"></app-base-input>
                    </div>
                    <div class="col-md-1 d-flex justify-content-center pb-2">
                        <button *ngIf="packingLists.length > 1" type="button" class="btn btn-link text-danger p-0" (click)="removePackingList(idx)" title="លុប">
                            <i class="bi bi-trash3 fs-5"></i>
                        </button>
                    </div>
                </div>
            </div>
        </div>

        <!-- Air Waybill Section -->
        <div class="attach-section">
            <div class="section-header mb-3">
                <div class="section-title fw-bold">
                    <i class="bi bi-airplane me-2 text-primary"></i>
                    <span>Air Waybill / Bill of Lading</span>
                </div>
            </div>
            <div class="attach-row p-3 border rounded">
                <div class="row g-3 align-items-end">
                    <div class="col-md-6">
                        <app-base-input [(value)]="airWaybill.number" placeholder="បញ្ចូលលេខ Air Waybill" label="Air Waybill / Bill of Lading"></app-base-input>
                    </div>
                    <div class="col-md-6">
                        <app-base-input [(value)]="airWaybill.date" type="date" label="Issue Date"></app-base-input>
                    </div>
                </div>
            </div>
        </div>
    </div>
  `,
    styles: [`
    :host { display: block; }
    .attach-row { background: var(--white); }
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
