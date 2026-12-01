import { Component } from '@angular/core';

@Component({
  selector: 'app-section-divider',
  standalone: true,
  template: `
    <div class="q-divider" aria-hidden="true">
      <div class="q-divider-track">
        <span class="q-crosshair q-crosshair--tl"></span>
        <span class="q-crosshair q-crosshair--tr"></span>
        <span class="q-crosshair q-crosshair--bl"></span>
        <span class="q-crosshair q-crosshair--br"></span>
      </div>
    </div>
  `
})
export class SectionDividerComponent {}
