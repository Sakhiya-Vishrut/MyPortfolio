import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-tech-pill',
  standalone: true,
  imports: [CommonModule],
  template: `
    <span
      class="inline-flex items-center gap-1.5 rounded-full border border-slate-700/60 bg-slate-800/50 px-3 py-1 font-mono text-xs font-medium text-slate-300 transition-all hover:border-sky-500/50 hover:bg-sky-500/10 hover:text-sky-300 hover:shadow-[0_0_12px_rgba(56,189,248,0.25)]"
    >
      <span class="h-1.5 w-1.5 rounded-full bg-sky-400"></span>
      <ng-content></ng-content>
    </span>
  `
})
export class TechPillComponent {
  @Input() tone: 'light' | 'dark' = 'dark';
}
