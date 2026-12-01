import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-architecture-diagram',
  standalone: true,
  imports: [CommonModule],
  styles: [`
    .arch-diagram {
      margin-top: 1.25rem;
      display: grid;
      gap: 1.25rem;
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
      background: rgba(7, 11, 18, 0.9);
      border: 1px solid rgba(255, 255, 255, 0.12);
      border-radius: 8px;
      padding: 0.6rem 0.9rem;
      text-align: center;
      font-size: 0.76rem;
      font-family: var(--mono-font);
      font-weight: 500;
      color: var(--text-primary);
      transition: border-color 0.25s ease, background 0.25s ease;
    }

    .arch-layer:hover {
      border-color: var(--border-cyan);
      background: rgba(6, 182, 212, 0.1);
    }

    .arch-layer.is-first {
      border-style: dashed;
      color: var(--accent-cyan-bright);
    }

    .arch-layer.is-last {
      background: rgba(16, 185, 129, 0.16);
      color: #6ee7b7;
      font-weight: 700;
      border-color: rgba(16, 185, 129, 0.55);
    }

    .arch-arrow {
      text-align: center;
      color: var(--accent-cyan-bright);
      font-size: 0.85rem;
      line-height: 1;
    }

    .arch-services {
      border-top: 1px dashed rgba(255, 255, 255, 0.14);
      padding-top: 0.9rem;
      display: flex;
      flex-direction: column;
      gap: 0.55rem;
      justify-content: center;
    }

    @media screen and (min-width: 600px) {
      .arch-services {
        border-top: none;
        border-left: 1px dashed rgba(255, 255, 255, 0.14);
        padding-left: 1.15rem;
        padding-top: 0;
      }
    }

    .arch-services-title {
      font-family: var(--mono-font);
      font-size: 0.68rem;
      font-weight: 700;
      text-transform: uppercase;
      letter-spacing: 0.08em;
      color: var(--accent-cyan-bright);
      text-align: center;
      margin-bottom: 0.2rem;
    }

    .arch-service-pill {
      background: rgba(6, 182, 212, 0.08);
      border: 1px solid rgba(34, 211, 238, 0.25);
      border-radius: 8px;
      padding: 0.55rem 0.75rem;
      text-align: center;
      font-size: 0.72rem;
      font-family: var(--mono-font);
      color: var(--text-primary);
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
            <div class="arch-arrow">&#8595;</div>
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
