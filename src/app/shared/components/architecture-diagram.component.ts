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
              class="rounded-sm border-2 px-4 py-2 text-center text-sm font-semibold"
              [ngClass]="{
                'border-dashed border-(--color-ink)/40 text-(--color-ink)': i === 0,
                'border-(--color-accent) bg-(--color-accent) text-(--color-canvas)': i === layers.length - 1,
                'border-(--color-accent) text-(--color-accent)': i > 0 && i < layers.length - 1
              }"
            >
              {{ layer }}
            </div>
            @if (i < layers.length - 1) {
              <span aria-hidden="true" class="text-center font-mono text-(--color-accent)">↓</span>
            }
          </div>
        }
      </div>

      <div class="flex flex-col justify-center gap-3 border-t-2 border-dashed border-(--color-accent)/30 pt-4 sm:border-l-2 sm:border-t-0 sm:pl-6 sm:pt-0">
        <p class="font-marker text-xl text-(--color-accent)">supporting services</p>
        @for (service of supportingServices; track service) {
          <div class="rounded-sm bg-(--color-ink)/90 px-4 py-2 text-center text-sm font-medium text-(--color-canvas)">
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
    'User',
    'ASP.NET Core MVC',
    'Controllers',
    'Services / Business Logic',
    'Repository Pattern',
    'Entity Framework Core',
    'PostgreSQL'
  ];

  readonly supportingServices = [
    'JWT Authentication',
    'SMTP Email (Gmail)',
    'QuestPDF'
  ];
}
