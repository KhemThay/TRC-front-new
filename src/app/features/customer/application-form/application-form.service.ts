import { Injectable, computed, signal, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { environment } from '../../../../environments/environment';
import { firstValueFrom } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class ApplicationFormService {
    private http = inject(HttpClient);
    private apiUrl = environment.apiUrl;

    // State
    private allApplicationsState = signal<any[]>([]);
    isLoading = signal<boolean>(false);
    search = signal<string>('');
    services = signal<any[]>([]);

    filters = signal<{
        serviceId: number | null;
        status: string;
        dateRange: string;
    }>({
        serviceId: null,
        status: '',
        dateRange: ''
    });

    page = signal<number>(1);
    limit = signal<number>(100);
    totalItems = signal<number>(0);
    totalPages = signal<number>(0);

    // Derived State (Filtering)
    applicationForms = computed(() => {
        let result = [...this.allApplicationsState()];

        const q = this.search().toLowerCase().trim();
        if (q) {
            result = result.filter(item =>
                (item.application_id || '').toLowerCase().includes(q) ||
                (item.applicant_id?.name_km || '').includes(q) ||
                (item.company_id?.name_km || '').includes(q) ||
                (item.subject?.name_km || '').includes(q) ||
                (item.comment || '').toLowerCase().includes(q)
            );
        }

        const currentFilters = this.filters();

        // Status filter (replaces tabs)
        if (currentFilters.status) {
            result = result.filter(item => item.current_status === currentFilters.status);
        }

        if (currentFilters.serviceId) {
            result = result.filter(item => item.service_id === currentFilters.serviceId || item.subject?.id === currentFilters.serviceId);
        }

        if (currentFilters.dateRange) {
            const dates = currentFilters.dateRange.split(' to ');
            if (dates.length === 2) {
                const startDate = new Date(dates[0]).getTime();
                const endDate = new Date(dates[1]).setHours(23, 59, 59, 999);
                result = result.filter(item => {
                    const d = item.request_date ? new Date(item.request_date).getTime() : null;
                    return d && d >= startDate && d <= endDate;
                });
            }
        }

        return result;
    });

    // Statistics computed based on all applications
    statValues = computed(() => {
        const all = this.allApplicationsState();
        return {
            total: this.totalItems(),
            pending: all.filter(f => f.current_status === 'Pending').length,
            approved: all.filter(f => f.current_status === 'Approved').length,
            rejected: all.filter(f => f.current_status === 'Rejected').length,
        };
    });

    async fetchApplicationForms() {
        this.isLoading.set(true);
        try {
            const params: any = {
                page: this.page().toString(),
                limit: this.limit().toString(),
            };

            const res = await firstValueFrom(
                this.http.get<any>(`${this.apiUrl}/customer/forms`, { params })
            );

            this.allApplicationsState.set(res?.data?.items || []);
            const meta = res?.data?.meta;
            if (meta) {
                this.totalItems.set(meta.totalItems || 0);
                this.totalPages.set(meta.totalPages || 0);
            }
        } catch (error) {
            console.error('Failed to fetch applications', error);
        } finally {
            this.isLoading.set(false);
        }
    }

    async fetchServices() {
        try {
            const res = await firstValueFrom(this.http.get<any>(`${this.apiUrl}/services`));
            this.services.set(res?.data || []);
        } catch (error) {
            console.error('Failed to fetch services', error);
        }
    }

    resetFilters() {
        this.search.set('');
        this.filters.set({ serviceId: null, status: '', dateRange: '' });
    }

    getAllApplications() {
        return this.allApplicationsState();
    }
}
