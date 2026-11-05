import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-tech-pill',
  standalone: true,
  imports: [CommonModule],
  template: `
    <span
      [class]="
        'inline-block rounded-full border px-3 py-1 text-xs font-medium transition-transform hover:-translate-y-0.5 ' +
        (tone === 'light'
          ? 'border-(--color-canvas)/35 text-(--color-canvas)'
          : 'border-(--color-accent)/40 text-(--color-accent)')
      "
    >
      <ng-content></ng-content>
    </span>
  `
})
export class TechPillComponent {
  @Input() tone: 'light' | 'dark' = 'light';
}
