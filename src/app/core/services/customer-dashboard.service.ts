import { Injectable, inject, signal, computed } from '@angular/core';
import { ApiService } from './api.service';
import { ToastService } from './toast.service';
import { firstValueFrom } from 'rxjs';

@Injectable({
    providedIn: 'root'
})
export class CustomerDashboardService {
    private api = inject(ApiService);
    private toastService = inject(ToastService);

    applicationForms = signal<any[]>([]);
    companies = signal<any[]>([]);
    employees = signal<any[]>([]);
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
            totalCompanies: this.companies().length,
            totalEmployees: this.employees().length,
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
            const [formsRes, companiesRes, employeesRes] = await Promise.all([
                firstValueFrom(this.api.get<any>('/customer/forms')),
                firstValueFrom(this.api.get<any>('/customer/companies')),
                firstValueFrom(this.api.get<any>('/customer/employees')),
            ]);

            this.applicationForms.set(formsRes?.data?.items || []);
            this.companies.set(companiesRes?.data?.items || []);
            this.employees.set(employeesRes?.data?.items || []);
        } catch (error: any) {
            const message = error.error?.message || error.message || 'There was an error while fetching data';
            this.toastService.showToast(message, 'danger');
        } finally {
            this.isLoading.set(false);
        }
    }
}
