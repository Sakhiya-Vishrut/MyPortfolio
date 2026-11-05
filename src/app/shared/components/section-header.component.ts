import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RevealDirective } from '../directives/reveal.directive';

@Component({
  selector: 'app-section-header',
  standalone: true,
  imports: [CommonModule, RevealDirective],
  template: `
    <div appReveal class="reveal relative mb-12 text-center sm:mb-16">
      <p [class]="'font-marker text-2xl sm:text-3xl ' + (tone === 'light' ? 'text-(--color-canvas)' : 'text-(--color-accent)')">
        {{ kicker }}
      </p>
      <h2 [class]="'font-display text-5xl tracking-tight sm:text-7xl ' + (tone === 'light' ? 'text-(--color-paper)' : 'text-(--color-ink)')">
        {{ title }}
      </h2>
    </div>
  `
})
export class SectionHeaderComponent {
  @Input({ required: true }) kicker!: string;
  @Input({ required: true }) title!: string;
  @Input() tone: 'light' | 'dark' = 'light';
}
