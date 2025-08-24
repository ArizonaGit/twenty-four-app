import { Component } from '@angular/core';
import { CartaLayoutComponent } from './components/carta-layout/carta-layout.component';
import { ParticleBgComponent } from './components/particle-bg/particle-bg.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CartaLayoutComponent, ParticleBgComponent],
  template: `
    <div class="app-container">
      <app-particle-bg></app-particle-bg>
      <app-carta-layout></app-carta-layout>
    </div>
  `,
  styles: [`
    .app-container {
      position: relative;
      min-height: 100vh;
      background: linear-gradient(135deg, #0a0a0a 0%, #0f1419 50%, #0a0a0a 100%);
    }
  `]
})
export class AppComponent {}