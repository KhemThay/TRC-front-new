import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ICellRendererAngularComp } from 'ag-grid-angular';
import { ICellRendererParams } from 'ag-grid-community';

@Component({
    selector: 'app-status-cell-renderer',
    standalone: true,
    imports: [CommonModule],
    template: `
    <div class="status-cell">
        <span class="status-dot" [ngClass]="getDotClass()"></span>
        <span class="status-text" [ngClass]="getTextClass()">{{ getStatusLabel() }}</span>
    </div>
  `,
    styles: [`
    .status-cell {
      display: flex;
      align-items: center;
      gap: 8px;
      height: 100%;
    }
    .status-dot {
      width: 8px;
      height: 8px;
      border-radius: 50%;
      flex-shrink: 0;
    }
    .status-text {
      font-weight: 500;
      font-size: 13px;
    }
    
    /* Pending */
    .dot-warning { background-color: #EF7C00; }
    .text-warning { color: #EF7C00; }
    
    /* Approved */
    .dot-success { background-color: #28A745; }
    .text-success { color: #28A745; }
    
    /* Rejected */
    .dot-danger { background-color: #DC3545; }
    .text-danger { color: #DC3545; }
    
    /* Default */
    .dot-secondary { background-color: #6C757D; }
    .text-secondary { color: #6C757D; }
  `]
})
export class StatusCellRendererComponent implements ICellRendererAngularComp {
    value: string = '';

    agInit(params: ICellRendererParams): void {
        this.value = params.value;
    }

    refresh(params: ICellRendererParams): boolean {
        this.value = params.value;
        return true;
    }

    getDotClass(): string {
        switch (this.value) {
            case 'Pending': return 'dot-warning';
            case 'Approved': return 'dot-success';
            case 'Active': return 'dot-success';
            case 'Rejected': return 'dot-danger';
            case 'Inactive': return 'dot-secondary';
            default: return 'dot-secondary';
        }
    }

    getTextClass(): string {
        switch (this.value) {
            case 'Pending': return 'text-warning';
            case 'Approved': return 'text-success';
            case 'Active': return 'text-success';
            case 'Rejected': return 'text-danger';
            case 'Inactive': return 'text-secondary';
            default: return 'text-secondary';
        }
    }

    getStatusLabel(): string {
        switch (this.value) {
            case 'Pending': return 'កំពុងត្រួតពិនិត្យ';
            case 'Approved': return 'បានអនុម័ត';
            case 'Active': return 'សកម្ម';
            case 'Rejected': return 'បដិសេធ';
            case 'Inactive': return 'អសកម្ម';
            default: return 'មិនស្គាល់';
        }
    }
}
