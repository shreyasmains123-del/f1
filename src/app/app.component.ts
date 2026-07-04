import { Component } from '@angular/core';
import { Formula1Component } from './formula1/formula1.component';

@Component({
  selector: 'app-root',
  standalone: true,
  templateUrl: './app.component.html',
  imports: [Formula1Component],
})
export class AppComponent {
  name: string = '';
}
