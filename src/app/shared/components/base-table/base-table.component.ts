import { Component, Input, OnChanges, SimpleChanges } from '@angular/core';
import { CommonModule } from '@angular/common';
import { AgGridAngular } from 'ag-grid-angular';
import { ColDef, ModuleRegistry, AllCommunityModule, themeQuartz } from 'ag-grid-community';
import { ActionCellRendererComponent } from '../action-cell-renderer/action-cell-renderer.component';

ModuleRegistry.registerModules([AllCommunityModule]);
@Component({
  selector: 'app-base-table',
  standalone: true,
  imports: [CommonModule, AgGridAngular],
  template: `
    <div class="card border-0 shadow-sm mb-2 dashboard-card position-relative w-100">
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
  @Input() isAction: boolean = true;
  @Input() columnFormatters: any = {};
  @Input() customRenderers: { [key: string]: any } = {};
  @Input() extraActions: ((item: any) => any[]) | null = null;

  agColumns: ColDef[] = [];

  ngOnChanges(changes: SimpleChanges) {
    if (changes['columns'] || changes['columnFormatters'] || changes['customRenderers'] || changes['extraActions'] || changes['isAction']) {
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
          cellStyle: {
            lineHeight: '52px'
          },
          valueFormatter: (params: any) => {
            if (this.columnFormatters[col.key]) {
              return this.columnFormatters[col.key](params.data);
            }
            return params.value;
          },
          cellRenderer: this.customRenderers[col.key] ? this.customRenderers[col.key] : (params: any) => {
            const val = params.valueFormatted !== undefined && params.valueFormatted !== null ? params.valueFormatted : params.value;
            if (val && typeof val === 'string' && val.length > 100) {
              const div = document.createElement('div');
              div.className = 'text-limit-2-lines';
              div.title = val;
              div.style.lineHeight = '1.4';
              div.style.whiteSpace = 'normal';
              div.style.paddingTop = '8px';
              div.style.wordBreak = 'break-word';
              div.innerText = val;
              return div;
            }
            return val;
          }
        };
      });

      // Add action column when isAction is true and extraActions is provided
      if (this.isAction && this.extraActions) {
        this.agColumns.push({
          headerName: 'សកម្មភាព',
          field: '__actions',
          width: 110,
          maxWidth: 110,
          minWidth: 110,
          sortable: false,
          flex: 0,
          cellRenderer: ActionCellRendererComponent,
          cellRendererParams: {
            extraActions: this.extraActions,
          },
        } as ColDef);
      }
    }
  }
}
