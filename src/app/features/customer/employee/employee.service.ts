import { Injectable, computed, signal, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { environment } from '../../../../environments/environment';
import { firstValueFrom } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class EmployeeService {
    private http = inject(HttpClient);
    private apiUrl = environment.apiUrl;

    // State
    private allEmployeesState = signal<any[]>([]);
    isLoading = signal<boolean>(false);
    search = signal<string>('');
    activeTab = signal<string>('all');
    filters = signal<{ gender: string, dateRange: string }>({ gender: '', dateRange: '' });

    page = signal<number>(1);
    limit = signal<number>(100);
    totalItems = signal<number>(0);
    totalPages = signal<number>(0);

    // Derived State
    employees = computed(() => {
        let result = [...this.allEmployeesState()];

        const currentSearch = this.search().trim().toLowerCase();
        if (currentSearch) {
            result = result.filter(item =>
                (item.name_km || '').toLowerCase().includes(currentSearch) ||
                (item.name_en || '').toLowerCase().includes(currentSearch) ||
                (item.position || '').toLowerCase().includes(currentSearch) ||
                (item.personal_phone || '').toLowerCase().includes(currentSearch) ||
                (item.personal_email || '').toLowerCase().includes(currentSearch)
            );
        }

        const currentTab = this.activeTab();
        if (currentTab !== 'all') {
            result = result.filter(item => item.gender === currentTab);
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

        return result;
    });

    async fetchEmployee() {
        this.isLoading.set(true);
        try {
            const params: any = {
                page: this.page().toString(),
                limit: this.limit().toString(),
            };

            const res = await firstValueFrom(
                this.http.get<any>(`${this.apiUrl}/customer/employees`, { params })
            );

            this.allEmployeesState.set(res?.data?.items || []);
            const meta = res?.data?.meta;
            if (meta) {
                this.totalItems.set(meta.totalItems || 0);
                this.totalPages.set(meta.totalPages || 0);
            }
        } catch (error) {
            console.error('Failed to fetch employees', error);
        } finally {
            this.isLoading.set(false);
        }
    }

    resetFilters() {
        this.search.set('');
        this.activeTab.set('all');
        this.filters.set({ gender: '', dateRange: '' });
    }

    getAllEmployees() {
        return this.allEmployeesState();
    }
}
