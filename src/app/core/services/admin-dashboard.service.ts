import { Injectable, inject, signal, computed } from '@angular/core';
import { ApiService } from './api.service';
import { ToastService } from './toast.service';
import { firstValueFrom } from 'rxjs';

@Injectable({
    providedIn: 'root'
})
export class AdminDashboardService {
    private api = inject(ApiService);
    private toastService = inject(ToastService);

    applicationForms = signal<any[]>([]);
    invoices = signal<any[]>([]);
    exchangeRates = signal<any[]>([]);
    isLoading = signal<boolean>(false);

    stats = computed(() => {
        const forms = this.applicationForms();
        const total = forms.length;
        const pending = forms.filter(f => f.current_status === 'Pending').length;
        const approved = forms.filter(f => f.current_status === 'Approved').length;
        const rejected = forms.filter(f => f.current_status === 'Rejected').length;

        return {
            totalApplications: total,
            pendingApplications: pending,
            approvedApplications: approved,
            rejectedApplications: rejected,
            totalInvoices: this.invoices().length,
            totalExchangeRates: this.exchangeRates().length,
        };
    });

    chartData = computed(() => {
        const s = this.stats();
        return {
            labels: ['កំពុងត្រួតពិនិត្យ', 'បានអនុម័ត', 'បដិសេធ'],
            values: [
                s.pendingApplications,
                s.approvedApplications,
                s.rejectedApplications,
            ],
            colors: ['#EF7C00', '#28A745', '#DC3545'],
        };
    });

    recentApplications = computed(() => {
        return [...this.applicationForms()]
            .sort((a, b) => new Date(b.request_date).getTime() - new Date(a.request_date).getTime())
            .slice(0, 5);
    });

    async fetchDashboardData(): Promise<void> {
        this.isLoading.set(true);
        try {
            const [formsRes, invoicesRes, ratesRes] = await Promise.all([
                firstValueFrom(this.api.get<any>('/admin/application-forms')),
                firstValueFrom(this.api.get<any>('/admin/invoice-statements')),
                firstValueFrom(this.api.get<any>('/admin/exchange-rates')),
            ]);

            this.applicationForms.set(formsRes?.data?.items || []);
            this.invoices.set(invoicesRes?.data?.items || []);
            this.exchangeRates.set(ratesRes?.data?.items || []);
        } catch (error: any) {
            const message = error.error?.message || error.message || 'There was an error while fetching data';
            this.toastService.showToast(message, 'danger');
        } finally {
            this.isLoading.set(false);
        }
    }
}
