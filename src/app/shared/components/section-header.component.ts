import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RevealDirective } from '../directives/reveal.directive';

@Component({
  selector: 'app-section-header',
  standalone: true,
  imports: [CommonModule, RevealDirective],
  template: `
    <div appReveal class="reveal relative mb-12 text-center sm:mb-16">
      <div class="inline-flex items-center gap-2 rounded-full border border-sky-500/30 bg-sky-500/10 px-4 py-1 text-xs font-semibold uppercase tracking-widest text-sky-400 backdrop-blur-md">
        <span class="h-1.5 w-1.5 rounded-full bg-sky-400"></span>
        {{ kicker }}
      </div>
      <h2 class="mt-4 font-display text-4xl font-extrabold tracking-tight sm:text-5xl lg:text-6xl text-gradient-title">
        {{ title }}
      </h2>
      @if (subtitle) {
        <p class="mx-auto mt-4 max-w-2xl text-base text-slate-400 sm:text-lg">
          {{ subtitle }}
        </p>
      }
    </div>
  `
})
export class SectionHeaderComponent {
  @Input({ required: true }) kicker!: string;
  @Input({ required: true }) title!: string;
  @Input() subtitle?: string;
  @Input() tone: 'light' | 'dark' = 'dark';
}
