import { Component, inject, computed, signal, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FinanceService, ExchangeRate } from '../../../core/services/finance.service';
import { BaseTableComponent } from '../../../shared/components/base-table/base-table.component';
import { BaseFilterComponent, FilterConfig } from '../../../shared/components/base-filter/base-filter.component';
import { BaseButtonComponent } from '../../../shared/components/base-button/base-button.component';
import { BaseModalComponent } from '../../../shared/components/base-modal/base-modal.component';
import { BaseInputComponent } from '../../../shared/components/base-input/base-input.component';
import { BaseSelectOptionComponent } from '../../../shared/components/base-select-option/base-select-option.component';
import { StatusCellRendererComponent } from '../../../shared/components/status-cell-renderer/status-cell-renderer.component';
import { FormsModule } from '@angular/forms';

@Component({
    selector: 'app-exchange-rate',
    standalone: true,
    imports: [CommonModule, BaseTableComponent, BaseFilterComponent, BaseButtonComponent, BaseModalComponent, BaseInputComponent, BaseSelectOptionComponent, FormsModule],
    templateUrl: './exchange-rate.component.html',
    styleUrl: './exchange-rate.component.css'
})
export class ExchangeRateComponent implements OnInit {
    financeService = inject(FinanceService);

    // Modal State
    showAddModal = signal(false);
    newRate = {
        currency: 'KHR',
        rate_per_usd: ''
    };
    isSaving = signal(false);

    currencyOptions = [
        { value: 'KHR', text: 'KHR (រៀល)' },
        { value: 'USD', text: 'USD (ដុល្លារ)' },
        { value: 'EUR', text: 'EUR (អឺរ៉ូ)' },
        { value: 'THB', text: 'THB (បាត)' },
        { value: 'CNY', text: 'CNY (យ័ន)' },
    ];

    // Filter Config
    searchQuery = '';
    filterValues: any = {};
    filterConfig: FilterConfig[] = [
        {
            key: 'status',
            type: 'select' as const,
            placeholder: 'All Status',
            options: [
                { text: 'All Status', value: '' },
                { text: 'Active', value: '1' },
                { text: 'Inactive', value: '0' }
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
        { key: 'currency', label: 'រូបិយប័ណ្ណ (Currency)' },
        { key: 'rate_per_usd', label: 'អត្រាប្តូរប្រាក់ (Rate per USD)' },
        { key: 'statusText', label: 'ស្ថានភាព (Status)' },
        { key: 'created_at', label: 'កាលបរិច្ឆេទបង្កើត (Created At)' }
    ];

    customRenderers = {
        no: (params: any) => params.node.rowIndex + 1,
        currency: (params: any) => `<span class="fw-medium">${params.value}</span>`,
        rate_per_usd: (params: any) => `<span class="fw-medium text-success">៛ ${parseFloat(params.value).toLocaleString('en-US')}</span>`,
        statusText: StatusCellRendererComponent,
        created_at: (params: any) => {
            if (!params.value) return 'N/A';
            const d = new Date(params.value);
            return '<span class="text-muted">' + d.toLocaleDateString('km-KH', { year: 'numeric', month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' }) + '</span>';
        }
    };

    rates = computed(() => {
        let items = this.financeService.getExchangeRates()();

        if (this.filterValues['status']) {
            const isActive = parseInt(this.filterValues['status'], 10);
            items = items.filter(u => u.active === isActive);
        }

        // Map status for StatusCellRenderer
        return items.map(u => ({
            ...u,
            statusText: u.active === 1 ? 'Active' : 'Inactive'
        }));
    });

    openAddModal() {
        this.newRate = { currency: 'KHR', rate_per_usd: '' };
        this.showAddModal.set(true);
    }

    saveNewRate() {
        if (!this.newRate.rate_per_usd) return;
        this.isSaving.set(true);

        setTimeout(() => {
            const currentRates = this.financeService.getExchangeRates()();
            const newId = currentRates.length > 0 ? Math.max(...currentRates.map(r => r.id)) + 1 : 1;

            this.financeService.exchangeRates.set([{
                id: newId,
                currency: this.newRate.currency,
                rate_per_usd: this.newRate.rate_per_usd,
                active: 1, // Default newly created rate to active
                created_at: new Date().toISOString(),
                updated_at: new Date().toISOString()
            }, ...currentRates]);

            this.isSaving.set(false);
            this.showAddModal.set(false);
        }, 800);
    }

    ngOnInit() { }
}
