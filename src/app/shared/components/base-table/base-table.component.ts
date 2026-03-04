import { Component, Input, OnChanges, SimpleChanges } from '@angular/core';
import { CommonModule } from '@angular/common';
import { AgGridAngular } from 'ag-grid-angular';
import { ColDef, ModuleRegistry, AllCommunityModule, themeQuartz } from 'ag-grid-community';

ModuleRegistry.registerModules([AllCommunityModule]);
@Component({
  selector: 'app-base-table',
  standalone: true,
  imports: [CommonModule, AgGridAngular],
  template: `
    <div class="card border-0 shadow-sm mb-4 dashboard-card position-relative w-100 overflow-hidden">
      <div class="p-0 w-100">
        <div *ngIf="isLoading" class="position-absolute w-100 h-100 bg-white d-flex align-items-center justify-content-center" style="z-index: 10; opacity: 0.8; border-radius: var(--border-radius);">
           <div class="spinner-border text-primary" role="status">
              <span class="visually-hidden">Loading...</span>
           </div>
        </div>
        <ag-grid-angular
          style="width: 100%; height: 100%; --ag-borders: none;"
          [domLayout]="'autoHeight'"
          [theme]="myTheme"
          [rowData]="items"
          [columnDefs]="agColumns"
          [pagination]="true"
          [paginationPageSize]="10"
          [paginationPageSizeSelector]="[10, 25, 50, 100]"
          rowSelection="multiple"
          [suppressCellFocus]="true"
          [rowHeight]="52"
          [headerHeight]="48">
        </ag-grid-angular>
      </div>
    </div>
  `,
  styles: [`
    :host {
      display: block;
      width: 100%;
    }
    :host ::ng-deep .ag-root-wrapper {
      border: none !important;
    }
  `]
})
export class BaseTableComponent implements OnChanges {
  myTheme = themeQuartz;
  @Input() items: any[] = [];
  @Input() columns: { key: string, label: string }[] = [];
  @Input() isLoading: boolean = false;
  @Input() columnFormatters: any = {};
  @Input() extraActions: (item: any) => any[] = () => [];

  agColumns: ColDef[] = [];

  ngOnChanges(changes: SimpleChanges) {
    if (changes['columns'] || changes['columnFormatters']) {
      this.agColumns = this.columns.map((col, index) => {
        const isFirst = index === 0;
        return {
          field: col.key,
          headerName: col.label,
          minWidth: isFirst ? 50 : 80,
          width: isFirst ? 60 : undefined,
          flex: isFirst ? 0 : 1,
          autoHeight: false,
          wrapText: false,
          valueFormatter: (params) => {
            if (this.columnFormatters[col.key]) {
              return this.columnFormatters[col.key](params.data);
            }
            return params.value;
          }
        };
      });

      // Optional: if extraActions exist, we can add a column for them but AG Grid handles actions via cellRenderer.
      // For simplicity matching the prompt, we keep the default structure and can expand cellRenderer if actions are needed.
    }
  }
}
