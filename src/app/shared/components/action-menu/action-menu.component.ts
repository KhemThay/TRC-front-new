import { Component, Input, ElementRef, ViewChild, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TooltipModule } from 'primeng/tooltip';

export interface ActionItem {
  label: string;
  icon?: string;
  danger?: boolean;
  onClick: () => void;
}

@Component({
  selector: 'app-action-menu',
  standalone: true,
  imports: [CommonModule, TooltipModule],
  template: `
    <div class="action-dropdown" #dropdownContainer>
      <button #toggleBtn
        class="btn btn-sm btn-action border-0 rounded-circle d-flex align-items-center justify-content-center"
        type="button"
        [pTooltip]="tooltipText"
        tooltipPosition="top"
        [style.width.px]="32"
        [style.height.px]="32"
        (click)="toggle($event)">
        <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" viewBox="0 0 16 16">
          <path d="M9.5 13a1.5 1.5 0 1 1-3 0 1.5 1.5 0 0 1 3 0m0-5a1.5 1.5 0 1 1-3 0 1.5 1.5 0 0 1 3 0m0-5a1.5 1.5 0 1 1-3 0 1.5 1.5 0 0 1 3 0"/>
        </svg>
      </button>
    </div>
  `,
  styles: [`
    .action-dropdown {
      display: flex;
      justify-content: center;
    }

    .btn-action {
      background-color: var(--border-color, #e2e8f0);
      color: var(--text-secondary, #64748b);
      transition: all 0.2s ease;
    }

    .btn-action:hover,
    .btn-action:active {
      background-color: var(--secondary, #6366f1);
      color: var(--white, #fff);
    }
  `]
})
export class ActionMenuComponent implements OnDestroy {
  @Input() actions: ActionItem[] = [];

  @ViewChild('toggleBtn', { static: false }) toggleBtn!: ElementRef;

  isOpen = false;
  private menuElement: HTMLUListElement | null = null;
  private scrollHandler = () => this.positionDropdown();
  private clickHandler = (e: MouseEvent) => this.onDocumentClick(e);

  constructor(private elementRef: ElementRef) { }

  get tooltipText(): string {
    return this.isOpen ? '' : '\u179F\u1780\u1798\u17D2\u1798\u1797\u17B6\u1796';
  }

  ngOnDestroy() {
    this.removeMenu();
    document.removeEventListener('click', this.clickHandler);
    window.removeEventListener('scroll', this.scrollHandler, true);
  }

  private onDocumentClick(event: MouseEvent) {
    if (!this.isOpen) return;
    const clickedInside = this.elementRef.nativeElement.contains(event.target);
    const clickedMenu = this.menuElement?.contains(event.target as Node);
    if (!clickedInside && !clickedMenu) {
      this.close();
    }
  }

  toggle(event: Event) {
    event.stopPropagation();
    if (this.isOpen) {
      this.close();
    } else {
      this.open();
    }
  }

  private open() {
    // Close any other open action menus
    document.querySelectorAll('.action-dropdown-menu.show').forEach(el => el.remove());

    this.isOpen = true;
    this.createMenu();
    this.positionDropdown();
    document.addEventListener('click', this.clickHandler);
    window.addEventListener('scroll', this.scrollHandler, true);
  }

  private close() {
    this.isOpen = false;
    this.removeMenu();
    document.removeEventListener('click', this.clickHandler);
    window.removeEventListener('scroll', this.scrollHandler, true);
  }

  private createMenu() {
    this.menuElement = document.createElement('ul');
    this.menuElement.className = 'dropdown-menu action-dropdown-menu shadow border-0 show';
    this.menuElement.style.cssText = `
      position: fixed;
      z-index: 9999;
      min-width: 180px;
      font-size: 0.875rem;
      border-radius: 0.5rem;
      padding: 0.25rem 0;
      background: #fff;
    `;

    this.actions.forEach(action => {
      const li = document.createElement('li');
      const a = document.createElement('a');
      a.className = 'dropdown-item d-flex align-items-center gap-2';
      a.role = 'button';
      a.style.cssText = 'font-size: 0.875rem; padding: 0.5rem 1rem; cursor: pointer;';

      if (action.danger) {
        a.classList.add('text-danger');
      }

      if (action.icon) {
        const i = document.createElement('i');
        i.className = action.icon;
        i.style.cssText = 'width: 16px; text-align: center;';
        a.appendChild(i);
      }

      a.appendChild(document.createTextNode(` ${action.label}`));

      a.addEventListener('click', (e) => {
        e.stopPropagation();
        this.close();
        if (action.onClick) action.onClick();
      });

      // Hover effects
      a.addEventListener('mouseenter', () => {
        if (action.danger) {
          a.style.backgroundColor = '#fef2f2';
          a.style.color = '#dc2626';
        } else {
          a.style.backgroundColor = '#f8f9fa';
        }
      });
      a.addEventListener('mouseleave', () => {
        a.style.backgroundColor = '';
        a.style.color = action.danger ? '#dc3545' : '';
      });

      li.appendChild(a);
      this.menuElement!.appendChild(li);
    });

    document.body.appendChild(this.menuElement);
  }

  private removeMenu() {
    if (this.menuElement && this.menuElement.parentNode) {
      this.menuElement.parentNode.removeChild(this.menuElement);
    }
    this.menuElement = null;
  }

  private positionDropdown() {
    if (!this.toggleBtn || !this.menuElement) return;
    const rect = this.toggleBtn.nativeElement.getBoundingClientRect();
    const menuHeight = this.menuElement.offsetHeight || (this.actions.length * 38 + 8);
    const spaceBelow = window.innerHeight - rect.bottom;
    const spaceAbove = rect.top;

    if (spaceBelow < menuHeight && spaceAbove > menuHeight) {
      // Open upward
      this.menuElement.style.top = `${rect.top - menuHeight - 4}px`;
    } else {
      // Open downward (default)
      this.menuElement.style.top = `${rect.bottom + 4}px`;
    }
    this.menuElement.style.left = `${rect.right}px`;
    this.menuElement.style.transform = 'translateX(-100%)';
  }
}
