import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-architecture-diagram',
  standalone: true,
  imports: [CommonModule],
  template: `
    <figure class="mt-4 grid gap-6 sm:grid-cols-[1fr_auto]" aria-label="TransportGuru architecture diagram">
      <div class="flex flex-col gap-1">
        @for (layer of layers; track layer; let i = $index) {
          <div class="flex flex-col gap-1">
            <div
              class="rounded-xl border px-4 py-2.5 text-center font-mono text-xs font-semibold shadow-sm transition-all hover:scale-105"
              [ngClass]="{
                'border-dashed border-slate-600 bg-slate-900/40 text-slate-400': i === 0,
                'border-emerald-500/50 bg-emerald-500/15 text-emerald-300 shadow-[0_0_15px_rgba(16,185,129,0.2)]': i === layers.length - 1,
                'border-sky-500/40 bg-sky-500/10 text-sky-200': i > 0 && i < layers.length - 1
              }"
            >
              {{ layer }}
            </div>
            @if (i < layers.length - 1) {
              <span aria-hidden="true" class="text-center font-mono text-xs text-sky-400">↓</span>
            }
          </div>
        }
      </div>

      <div class="flex flex-col justify-center gap-3 border-t-2 border-dashed border-white/10 pt-4 sm:border-l-2 sm:border-t-0 sm:pl-6 sm:pt-0">
        <p class="font-mono text-xs uppercase tracking-wider text-sky-400 font-bold">Supporting Services</p>
        @for (service of supportingServices; track service) {
          <div class="rounded-xl border border-indigo-500/30 bg-indigo-500/15 px-4 py-2 text-center font-mono text-xs font-semibold text-indigo-200 shadow-sm">
            {{ service }}
          </div>
        }
      </div>
      <figcaption class="sr-only">
        Request flow from user through MVC, controllers, services, repositories and EF Core to PostgreSQL, with JWT, SMTP and QuestPDF as supporting services.
      </figcaption>
    </figure>
  `
})
export class ArchitectureDiagramComponent {
  readonly layers = [
    'User (Client Request)',
    'ASP.NET Core MVC',
    'API Controllers',
    'Services / Business Logic Layer',
    'Repository Pattern (Data Abstraction)',
    'Entity Framework Core (ORM)',
    'PostgreSQL Database'
  ];

  readonly supportingServices = [
    'JWT Authentication & Middleware',
    'SMTP Email Notifications (Gmail)',
    'QuestPDF Document Engine'
  ];
}
