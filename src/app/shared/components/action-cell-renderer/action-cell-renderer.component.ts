import { Component } from '@angular/core';
import { ICellRendererAngularComp } from 'ag-grid-angular';
import { ICellRendererParams } from 'ag-grid-community';
import { ActionMenuComponent, ActionItem } from '../action-menu/action-menu.component';

@Component({
    selector: 'app-action-cell-renderer',
    standalone: true,
    imports: [ActionMenuComponent],
    template: `
    <div class="action-cell">
      <app-action-menu [actions]="actions"></app-action-menu>
    </div>
  `,
    styles: [`
    .action-cell {
      display: flex;
      align-items: center;
      justify-content: center;
      width: 100%;
      height: 100%;
    }
  `]
})
export class ActionCellRendererComponent implements ICellRendererAngularComp {
    actions: ActionItem[] = [];

    agInit(params: ICellRendererParams & { extraActions?: (item: any) => ActionItem[] }): void {
        this.updateActions(params);
    }

    refresh(params: ICellRendererParams & { extraActions?: (item: any) => ActionItem[] }): boolean {
        this.updateActions(params);
        return true;
    }

    private updateActions(params: ICellRendererParams & { extraActions?: (item: any) => ActionItem[] }) {
        if (params.extraActions && params.data) {
            this.actions = params.extraActions(params.data);
        } else {
            this.actions = [];
        }
    }
}
