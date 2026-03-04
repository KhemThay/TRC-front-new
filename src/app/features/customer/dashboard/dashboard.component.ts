import { Component, OnInit, ElementRef, ViewChild, inject, afterNextRender, effect, computed } from '@angular/core';
import { CommonModule, DatePipe } from '@angular/common';
import { Router } from '@angular/router';
import { AuthService } from '../../../core/services/auth.service';
import { CustomerDashboardService } from '../../../core/services/customer-dashboard.service';
import { BaseStatCardComponent } from '../../../shared/components/base-stat-card/base-stat-card.component';
import { Chart, DoughnutController, ArcElement, Tooltip, Legend, BarController, BarElement, CategoryScale, LinearScale } from 'chart.js';

Chart.register(DoughnutController, ArcElement, Tooltip, Legend, BarController, BarElement, CategoryScale, LinearScale);

const barLabelPlugin = {
    id: 'barLabels',
    afterDatasetsDraw(chart: any) {
        const { ctx } = chart;
        chart.data.datasets.forEach((dataset: any, i: number) => {
            const meta = chart.getDatasetMeta(i);
            meta.data.forEach((bar: any, index: number) => {
                const value = dataset.data[index];
                if (value > 0) {
                    ctx.save();
                    ctx.fillStyle = dataset.backgroundColor;
                    ctx.font = 'bold 11px Inter, Kantumruy Pro, sans-serif';
                    ctx.textAlign = 'center';
                    ctx.textBaseline = 'bottom';
                    ctx.fillText(value, bar.x, bar.y - 4);
                    ctx.restore();
                }
            });
        });
    },
};

const tooltipConfig = {
    backgroundColor: '#1e293b',
    titleFont: { family: 'Inter, Kantumruy Pro, sans-serif', size: 13 },
    bodyFont: { family: 'Inter, Kantumruy Pro, sans-serif', size: 12 },
    padding: 12,
    cornerRadius: 8,
    displayColors: true,
    boxPadding: 6,
};

@Component({
    selector: 'app-customer-dashboard',
    standalone: true,
    imports: [CommonModule, BaseStatCardComponent],
    providers: [DatePipe],
    templateUrl: './dashboard.component.html',
    styleUrls: ['./dashboard.component.css']
})
export class CustomerDashboardComponent implements OnInit {
    authStore = inject(AuthService);
    dashboardStore = inject(CustomerDashboardService);
    router = inject(Router);
    private datePipe = inject(DatePipe);

    @ViewChild('barChartCanvas') barChartCanvas!: ElementRef<HTMLCanvasElement>;
    @ViewChild('doughnutChartCanvas') doughnutChartCanvas!: ElementRef<HTMLCanvasElement>;

    private barChartInstance: Chart | null = null;
    private doughnutChartInstance: Chart | null = null;

    formattedDate = computed(() => {
        const now = new Date();
        return now.toLocaleDateString('km-KH', {
            weekday: 'long', year: 'numeric', month: 'long', day: 'numeric'
        });
    });

    statCards = computed(() => [
        {
            value: this.dashboardStore.stats().totalApplications,
            title: 'ពាក្យស្នើសុំសរុប',
            icon: 'bi-file-earmark-text',
            variant: 'default',
            route: '/dashboard/application-forms',
        },
        {
            value: this.dashboardStore.stats().totalCompanies,
            title: 'ក្រុមហ៊ុនសរុប',
            icon: 'bi-building',
            variant: 'success',
            route: '/dashboard/company',
        },
        {
            value: this.dashboardStore.stats().totalEmployees,
            title: 'បុគ្គលិកសរុប',
            icon: 'bi-people',
            variant: 'default',
            route: '/dashboard/employee',
        },
    ]);

    legendItems = computed(() => {
        const d = this.dashboardStore.chartData();
        const total = d.values.reduce((s, v) => s + v, 0) || 1;
        return d.labels.map((label, i) => ({
            label,
            value: d.values[i],
            color: d.colors[i],
            percent: total > 0 ? Math.round((d.values[i] / total) * 100) : 0,
        }));
    });

    groupedBarData = computed(() => {
        const dayLabels = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
        const pending = new Array(7).fill(0);
        const approved = new Array(7).fill(0);
        const rejected = new Array(7).fill(0);

        this.dashboardStore.applicationForms().forEach(form => {
            const dayIndex = new Date(form.request_date).getDay();
            const idx = dayIndex === 0 ? 6 : dayIndex - 1;
            if (form.current_status === 'Pending') pending[idx]++;
            else if (form.current_status === 'Approved') approved[idx]++;
            else if (form.current_status === 'Rejected') rejected[idx]++;
        });

        return { dayLabels, pending, approved, rejected };
    });

    quickActions = [
        {
            label: 'ស្នើសុំពាក្យថ្មី',
            description: 'បង្កើតពាក្យស្នើសុំថ្មី',
            icon: 'bi-plus-circle',
            route: '/dashboard/application-forms',
            bgColor: 'rgba(0, 61, 124, 0.1)',
            iconColor: '#003D7C',
        },
        {
            label: 'បន្ថែមក្រុមហ៊ុន',
            description: 'ចុះឈ្មោះក្រុមហ៊ុនថ្មី',
            icon: 'bi-building-add',
            route: '/dashboard/company',
            bgColor: 'rgba(40, 167, 69, 0.1)',
            iconColor: '#28A745',
        },
        {
            label: 'បន្ថែមបុគ្គលិក',
            description: 'ចុះឈ្មោះបុគ្គលិកថ្មី',
            icon: 'bi-person-plus',
            route: '/dashboard/employee',
            bgColor: 'rgba(239, 124, 0, 0.1)',
            iconColor: '#EF7C00',
        },
    ];

    constructor() {
        effect(() => {
            const data = this.dashboardStore.chartData();
            if (!this.dashboardStore.isLoading()) {
                setTimeout(() => {
                    this.buildCharts();
                }, 0);
            }
        });
    }

    ngOnInit(): void {
        this.dashboardStore.fetchDashboardData();
    }

    formatDateTime(dateStr: string): string | null {
        if (!dateStr) return '—';
        return this.datePipe.transform(dateStr, 'dd/MM/yyyy HH:mm', '+0700');
    }

    getStatusBadgeClass(status: string): string {
        const map: any = {
            'Pending': 'bg-warning-subtle text-warning',
            'Approved': 'bg-success-subtle text-success',
            'Rejected': 'bg-danger-subtle text-danger',
        };
        return map[status] || 'bg-secondary-subtle text-secondary';
    }

    getStatusLabel(status: string): string {
        const map: any = {
            'Pending': 'កំពុងត្រួតពិនិត្យ',
            'Approved': 'បានអនុម័ត',
            'Rejected': 'បដិសេធ',
        };
        return map[status] || status || '—';
    }

    buildCharts(): void {
        this.buildBarChart();
        this.buildDoughnutChart();
    }

    buildBarChart(): void {
        if (!this.barChartCanvas) return;
        if (this.barChartInstance) this.barChartInstance.destroy();

        const g = this.groupedBarData();

        this.barChartInstance = new Chart(this.barChartCanvas.nativeElement, {
            type: 'bar',
            data: {
                labels: g.dayLabels,
                datasets: [
                    {
                        label: 'កំពុងត្រួតពិនិត្យ',
                        data: g.pending,
                        backgroundColor: '#EF7C00',
                        borderColor: '#EF7C00',
                        borderWidth: { top: 2, left: 0, right: 0, bottom: 0 },
                        borderRadius: 4,
                        borderSkipped: false,
                        maxBarThickness: 32,
                        categoryPercentage: 0.8,
                        barPercentage: 0.9,
                    },
                    {
                        label: 'បានអនុម័ត',
                        data: g.approved,
                        backgroundColor: '#28A745',
                        borderColor: '#28A745',
                        borderWidth: { top: 2, left: 0, right: 0, bottom: 0 },
                        borderRadius: 4,
                        borderSkipped: false,
                        maxBarThickness: 32,
                        categoryPercentage: 0.8,
                        barPercentage: 0.9,
                    },
                    {
                        label: 'បដិសេធ',
                        data: g.rejected,
                        backgroundColor: '#DC3545',
                        borderColor: '#DC3545',
                        borderWidth: { top: 2, left: 0, right: 0, bottom: 0 },
                        borderRadius: 4,
                        borderSkipped: false,
                        maxBarThickness: 32,
                        categoryPercentage: 0.8,
                        barPercentage: 0.9,
                    },
                ],
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                layout: { padding: { top: 20, bottom: 4 } },
                plugins: {
                    legend: {
                        display: true,
                        position: 'bottom',
                        labels: {
                            usePointStyle: true,
                            pointStyle: 'rect',
                            padding: 16,
                            font: { family: 'Inter, Kantumruy Pro, sans-serif', size: 11 },
                            color: '#6c757d',
                        },
                    },
                    tooltip: tooltipConfig as any,
                },
                scales: {
                    x: {
                        grid: { display: false },
                        ticks: {
                            font: { family: 'Inter, Kantumruy Pro, sans-serif', size: 12 },
                            color: '#6c757d',
                        },
                        border: { display: false },
                    },
                    y: {
                        beginAtZero: true,
                        grid: {
                            color: 'rgba(0,0,0,0.03)',
                            drawTicks: false,
                            display: true
                        },
                        ticks: {
                            font: { family: 'Inter, Kantumruy Pro, sans-serif', size: 11 },
                            color: '#adb5bd',
                            stepSize: 1,
                            padding: 8,
                        } as any,
                        border: { display: false, dash: [4, 4] },
                    },
                },
                animation: { duration: 800, easing: 'easeOutQuart' },
            },
            plugins: [barLabelPlugin],
        });
    }

    buildDoughnutChart(): void {
        if (!this.doughnutChartCanvas) return;
        if (this.doughnutChartInstance) this.doughnutChartInstance.destroy();

        const d = this.dashboardStore.chartData();
        this.doughnutChartInstance = new Chart(this.doughnutChartCanvas.nativeElement, {
            type: 'doughnut',
            data: {
                labels: d.labels,
                datasets: [{
                    data: d.values,
                    backgroundColor: d.colors,
                    borderWidth: 2,
                    borderColor: '#ffffff',
                    hoverOffset: 4,
                    borderRadius: 4,
                } as any],
            },
            options: {
                responsive: true,
                maintainAspectRatio: true,
                cutout: '65%',
                layout: { padding: 10 },
                plugins: {
                    legend: { display: false },
                    tooltip: tooltipConfig as any,
                },
                animation: {
                    animateRotate: true,
                    animateScale: true,
                    duration: 800,
                    easing: 'easeOutQuart',
                } as any,
            },
        });
    }

    navigate(route: string): void {
        this.router.navigate([route]);
    }
}
