import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-architecture-diagram',
  standalone: true,
  imports: [CommonModule],
  styles: [`
    .arch-diagram {
      margin-top: 1.5rem;
      display: grid;
      gap: 1.5rem;
    }

    @media screen and (min-width: 600px) {
      .arch-diagram {
        grid-template-columns: 1fr 220px;
      }
    }

    .arch-layers {
      display: flex;
      flex-direction: column;
      gap: 0.35rem;
    }

    .arch-layer {
      background: rgba(48, 41, 35, 0.7);
      border: 1px solid rgba(176, 141, 87, 0.3);
      border-radius: 0.75rem;
      padding: 0.65rem 1rem;
      text-align: center;
      font-size: 0.78rem;
      font-family: var(--second-font);
      font-weight: 600;
      color: var(--title-color);
      transition: border-color 0.3s ease, background 0.3s ease;
    }

    .arch-layer:hover {
      border-color: var(--first-color);
      background: rgba(176, 141, 87, 0.12);
    }

    .arch-layer.is-first {
      border-style: dashed;
      color: var(--first-color-light);
      background: rgba(32, 27, 24, 0.6);
    }

    .arch-layer.is-last {
      background: var(--first-color);
      color: var(--body-color);
      font-weight: 800;
      border-color: var(--first-color-light);
      box-shadow: 0 4px 16px rgba(176, 141, 87, 0.35);
    }

    .arch-arrow {
      text-align: center;
      color: var(--first-color-light);
      font-size: 0.9rem;
      line-height: 1;
    }

    .arch-services {
      border-top: 1px dashed rgba(176, 141, 87, 0.3);
      padding-top: 1rem;
      display: flex;
      flex-direction: column;
      gap: 0.65rem;
      justify-content: center;
    }

    @media screen and (min-width: 600px) {
      .arch-services {
        border-top: none;
        border-left: 1px dashed rgba(176, 141, 87, 0.3);
        padding-left: 1.25rem;
        padding-top: 0;
      }
    }

    .arch-services-title {
      font-family: var(--second-font);
      font-size: 0.75rem;
      font-weight: 700;
      text-transform: uppercase;
      letter-spacing: 0.05em;
      color: var(--first-color-light);
      text-align: center;
      margin-bottom: 0.25rem;
    }

    .arch-service-pill {
      background: rgba(32, 27, 24, 0.8);
      border: 1px solid rgba(176, 141, 87, 0.35);
      border-radius: 0.75rem;
      padding: 0.6rem 0.85rem;
      text-align: center;
      font-size: 0.75rem;
      font-family: var(--second-font);
      font-weight: 600;
      color: var(--first-color-light);
    }
  `],
  template: `
    <figure class="arch-diagram" aria-label="System architecture diagram">
      <div class="arch-layers">
        @for (layer of layers; track layer; let i = $index) {
          <div class="arch-layer" [class.is-first]="i === 0" [class.is-last]="i === layers.length - 1">
            {{ layer }}
          </div>
          @if (i < layers.length - 1) {
            <div class="arch-arrow">↓</div>
          }
        }
      </div>

      <div class="arch-services">
        <p class="arch-services-title">Supporting Services</p>
        @for (service of supportingServices; track service) {
          <div class="arch-service-pill">
            {{ service }}
          </div>
        }
      </div>
    </figure>
  `
})
export class ArchitectureDiagramComponent {
  readonly layers = [
    'User / Browser Interface (Razor Views)',
    'ASP.NET Core 8 MVC Controllers',
    'Service & Business Logic Layer (22+ Repositories)',
    'Data Contracts & AutoMapper DTOs',
    'Entity Framework Core 9 (ORM)',
    'PostgreSQL Database (Npgsql)'
  ];

  readonly supportingServices = [
    'JWT Cookie Authentication (AuthToken)',
    'Gmail SMTP Email Notifications',
    'QuestPDF Invoices & ClosedXML / EPPlus'
  ];
}
