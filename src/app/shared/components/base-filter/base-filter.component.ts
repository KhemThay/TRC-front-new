import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { BaseSelectOptionComponent } from '../base-select-option/base-select-option.component';
import { BaseIconFieldComponent } from '../base-icon-field/base-icon-field.component';
import { BaseDateRangeComponent } from '../base-date-range/base-date-range.component';

export interface FilterConfig {
    key: string;
    type: 'select' | 'daterange' | 'text';
    placeholder?: string;
    options?: any[];
}

@Component({
    selector: 'app-base-filter',
    standalone: true,
    imports: [CommonModule, FormsModule, BaseSelectOptionComponent, BaseIconFieldComponent, BaseDateRangeComponent],
    templateUrl: './base-filter.component.html',
    styleUrls: ['./base-filter.component.css']
})
export class BaseFilterComponent {
    @Input() filters: FilterConfig[] = [];
    @Input() modelValue: { [key: string]: any } = {};
    @Input() search: string = '';
    @Input() placeholder: string = 'Search...';
    @Input() showSearch: boolean = true;

    // Tab inputs
    @Input() tabs: { label: string, value: any, count?: number }[] = [];
    @Input() activeTab: any = 'all';

    @Output() modelValueChange = new EventEmitter<{ [key: string]: any }>();
    @Output() searchChange = new EventEmitter<string>();
    @Output() activeTabChange = new EventEmitter<any>();
    @Output() reset = new EventEmitter<void>();

    get activeFilterCount(): number {
        let count = 0;
        if (this.search?.trim()) count++;
        for (const filter of this.filters) {
            if (this.modelValue[filter.key]) count++;
        }
        return count;
    }

    onSearchChange(val: string) {
        this.searchChange.emit(val);
    }

    clearSearch() {
        this.searchChange.emit('');
    }

    updateFilter(key: string, value: any) {
        const newFilters = { ...this.modelValue, [key]: value };
        this.modelValueChange.emit(newFilters);
    }

    selectTab(tabValue: any) {
        this.activeTab = tabValue;
        this.activeTabChange.emit(tabValue);
    }

    resetAll() {
        const cleared: { [key: string]: any } = {};
        for (const filter of this.filters) {
            cleared[filter.key] = '';
        }
        this.modelValueChange.emit(cleared);
        this.searchChange.emit('');
        this.reset.emit();
    }
}
