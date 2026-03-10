import { Component, inject, computed, signal, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FinanceService, InvoiceStatement } from '../../../core/services/finance.service';
import { BaseTableComponent } from '../../../shared/components/base-table/base-table.component';
import { BaseFilterComponent, FilterConfig } from '../../../shared/components/base-filter/base-filter.component';
import { BaseButtonComponent } from '../../../shared/components/base-button/base-button.component';
import { BaseModalComponent } from '../../../shared/components/base-modal/base-modal.component';
import { FormsModule } from '@angular/forms';

@Component({
    selector: 'app-invoice-statement',
    standalone: true,
    imports: [CommonModule, BaseTableComponent, BaseFilterComponent, BaseButtonComponent, BaseModalComponent, FormsModule],
    templateUrl: './invoice-statement.component.html',
    styleUrl: './invoice-statement.component.css'
})
export class InvoiceStatementComponent implements OnInit {
    financeService = inject(FinanceService);

    showDetailsModal = signal(false);
    selectedInvoice = signal<InvoiceStatement | null>(null);

    // Filter Config
    searchQuery = '';
    filterValues: any = {};
    filterConfig: FilterConfig[] = [
        {
            key: 'bank',
            type: 'select' as const,
            placeholder: 'All Banks',
            options: [
                { text: 'All Banks', value: '' },
                { text: 'ABA Bank', value: 'ABA Bank' },
                { text: 'Acleda Bank', value: 'Acleda Bank' }
            ]
        },
        {
            key: 'dateRange',
            type: 'daterange',
            placeholder: 'ចាប់ពីថ្ងៃ - ដល់ថ្ងៃ',
        }
    ];

    // Table Columns
    columns = [
        { key: 'no', label: 'ល.រ' },
        { key: 'invoice_no', label: 'Invoice No.' },
        { key: 'application_id', label: 'App ID' },
        { key: 'company', label: 'Company' },
        { key: 'bank_name', label: 'Bank' },
        { key: 'rate_per_usd', label: 'Exchange Rate' },
        { key: 'amount_usd', label: 'Amount (USD)' },
        { key: 'amount_khr', label: 'Amount (KHR)' },
        { key: 'created_at', label: 'Created At' }
    ];

    extraActions = (item: InvoiceStatement) => [
        {
            label: 'View Details',
            icon: 'bi-eye',
            onClick: () => this.openDetailsModal(item)
        }
    ];

    customRenderers = {
        no: (params: any) => params.node.rowIndex + 1,
        company: (params: any) => {
            const km = params.data.company_name_km;
            const en = params.data.company_name_en;
            return `<div>${km}</div><small class="text-muted" style="line-height:1;display:block;">${en}</small>`;
        },
        rate_per_usd: (params: any) => `៛ ${parseFloat(params.value).toLocaleString('en-US')}`,
        amount_usd: (params: any) => `<span class="fw-medium text-primary">$${parseFloat(params.value).toLocaleString('en-US', { minimumFractionDigits: 2 })}</span>`,
        amount_khr: (params: any) => {
            // Compute real-time KHR from USD and Exchange Rate
            const usd = parseFloat(params.data.amount_usd);
            const rate = parseFloat(params.data.rate_per_usd);
            const khr = Math.round(usd * rate);
            return `<span class="fw-medium text-success">៛ ${khr.toLocaleString('en-US')}</span>`;
        },
        created_at: (params: any) => {
            if (!params.value) return 'N/A';
            const d = new Date(params.value);
            return '<span class="text-muted">' + d.toLocaleDateString('km-KH', { year: 'numeric', month: 'short', day: 'numeric' }) + '</span>';
        }
    };

    invoices = computed(() => {
        let items = this.financeService.getInvoiceStatements()();

        if (this.searchQuery) {
            const q = this.searchQuery.toLowerCase();
            items = items.filter(u =>
                (u.invoice_no || '').toLowerCase().includes(q) ||
                (u.application_id || '').toLowerCase().includes(q) ||
                (u.company_name_km || '').toLowerCase().includes(q) ||
                (u.company_name_en || '').toLowerCase().includes(q)
            );
        }

        if (this.filterValues['bank']) {
            items = items.filter(u => u.bank_name === this.filterValues['bank']);
        }

        return items;
    });

    openDetailsModal(invoice: InvoiceStatement) {
        this.selectedInvoice.set(invoice);
        this.showDetailsModal.set(true);
    }

    ngOnInit() { }
}
