import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { BaseToastComponent } from './shared/components/base-toast/base-toast.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, BaseToastComponent],
  template: `
    <app-base-toast />
    <router-outlet />
  `,
  styles: [],
})
export class AppComponent {
  title = 'e-registration-angular';
}
