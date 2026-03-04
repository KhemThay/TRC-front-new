import { Injectable, computed, signal, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { environment } from '../../../../environments/environment';
import { catchError } from 'rxjs/operators';
import { throwError, firstValueFrom } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class CompanyService {
    private http = inject(HttpClient);
    private apiUrl = environment.apiUrl;

    // State
    private allCompaniesState = signal<any[]>([]);
    isLoading = signal<boolean>(false);
    search = signal<string>('');
    activeTab = signal<string>('all');
    filters = signal<{ dateRange: string }>({ dateRange: '' });

    page = signal<number>(1);
    limit = signal<number>(100);
    totalItems = signal<number>(0);
    totalPages = signal<number>(0);

    // Derived State
    companies = computed(() => {
        let result = [...this.allCompaniesState()];

        const currentSearch = this.search().trim().toLowerCase();
        if (currentSearch) {
            result = result.filter(item =>
                (item.name_km || '').toLowerCase().includes(currentSearch) ||
                (item.name_en || '').toLowerCase().includes(currentSearch) ||
                (item.phone || '').toLowerCase().includes(currentSearch) ||
                (item.email || '').toLowerCase().includes(currentSearch)
            );
        }

        const currentFilters = this.filters();
        if (currentFilters.dateRange) {
            const dates = currentFilters.dateRange.split(' to ');
            if (dates.length === 2) {
                const startDate = new Date(dates[0]).getTime();
                const endDate = new Date(dates[1]).setHours(23, 59, 59, 999);
                result = result.filter(item => {
                    const d = item.created_at ? new Date(item.created_at).getTime() : null;
                    return d && d >= startDate && d <= endDate;
                });
            }
        }

        const currentTab = this.activeTab();
        if (currentTab === 'withAddress') {
            result = result.filter(item => item.capital_province || item.district || item.commune);
        }

        return result;
    });

    async fetchCompanies() {
        this.isLoading.set(true);
        try {
            const params: any = {
                page: this.page().toString(),
                limit: this.limit().toString(),
            };

            const res = await firstValueFrom(
                this.http.get<any>(`${this.apiUrl}/customer/companies`, { params })
            );

            this.allCompaniesState.set(res?.data?.items || []);
            const meta = res?.data?.meta;
            if (meta) {
                this.totalItems.set(meta.totalItems || 0);
                this.totalPages.set(meta.totalPages || 0);
            }
        } catch (error) {
            console.error('Failed to fetch companies', error);
        } finally {
            this.isLoading.set(false);
        }
    }

    resetFilters() {
        this.search.set('');
        this.activeTab.set('all');
        this.filters.set({ dateRange: '' });
    }

    // Expose all items directly for stats calculations
    getAllCompanies() {
        return this.allCompaniesState();
    }
}
