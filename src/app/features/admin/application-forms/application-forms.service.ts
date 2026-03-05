import { Injectable, inject, signal, computed } from '@angular/core';
import { ApiService } from '../../../core/services/api.service';
import { ToastService } from '../../../core/services/toast.service';
import { firstValueFrom } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class AdminApplicationFormsService {
    private api = inject(ApiService);
    private toastService = inject(ToastService);

    // State
    private allApplicationsState = signal<any[]>([]);
    services = signal<any[]>([]);
    isLoading = signal<boolean>(false);
    search = signal<string>('');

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

    statValues = computed(() => {
        const all = this.applicationForms(); // Important: derive stats from filtered results
        return {
            total: all.length,
            pending: all.filter(f => f.current_status === 'Pending').length,
            approved: all.filter(f => f.current_status === 'Approved').length,
            rejected: all.filter(f => f.current_status === 'Rejected').length,
        };
    });

    async fetchApplicationForms() {
        this.isLoading.set(true);
        try {
            const query = new URLSearchParams({
                page: this.page().toString(),
                limit: this.limit().toString(),
            }).toString();

            const res = await firstValueFrom(
                this.api.get<any>(`/admin/application-forms?${query}`)
            );

            this.allApplicationsState.set(res?.data?.items || []);
            const meta = res?.data?.meta;
            if (meta) {
                this.totalItems.set(meta.totalItems || 0);
                this.totalPages.set(meta.totalPages || 0);
            }
        } catch (error: any) {
            const message = error.error?.message || error.message || 'There was an error while fetching data';
            this.toastService.showToast(message, 'danger');
        } finally {
            this.isLoading.set(false);
        }
    }

    async fetchServices() {
        try {
            const res = await firstValueFrom(this.api.get<any>('/services'));
            this.services.set(res?.data || []);
        } catch (error) {
            console.error('Failed to fetch services', error);
        }
    }

    resetFilters() {
        this.search.set('');
        this.filters.update(f => ({ ...f, status: '', dateRange: '' }));
    }
}
