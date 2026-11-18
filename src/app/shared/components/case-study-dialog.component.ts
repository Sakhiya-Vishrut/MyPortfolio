import {
  Component,
  ElementRef,
  ViewChild,
  effect,
  inject,
  PLATFORM_ID
} from '@angular/core';
import { CommonModule, isPlatformBrowser } from '@angular/common';
import { PortfolioService } from '../../services/portfolio.service';
import { ScrollService } from '../../services/scroll.service';
import { ArchitectureDiagramComponent } from './architecture-diagram.component';

@Component({
  selector: 'app-case-study-dialog',
  standalone: true,
  imports: [
    CommonModule,
    ArchitectureDiagramComponent
  ],
  template: `
    <dialog
      #dialogRef
      (close)="onClose()"
      (click)="onBackdropClick($event)"
      aria-labelledby="cs-title"
      style="border: none; background: transparent; padding: 1rem; max-width: 900px; width: 100%; margin: auto;"
    >
      @if (project(); as p) {
        <div
          data-lenis-prevent
          style="max-height: 85vh; overflow-y: auto; background-color: var(--container-color); border: 1px solid hsla(var(--hue), 60%, 64%, 0.3); border-radius: 2.5rem; padding: 2.5rem; color: var(--text-color); box-shadow: 0 0 50px rgba(0, 0, 0, 0.9);"
        >
          <!-- Header -->
          <div style="display: flex; justify-content: space-between; align-items: flex-start; border-bottom: 1px solid hsla(var(--hue), 60%, 64%, 0.15); padding-bottom: 1.5rem;">
            <div>
              <span style="display: inline-block; padding: 0.35rem 0.85rem; border-radius: 2rem; background-color: var(--body-color); border: 1px solid var(--first-color); color: var(--first-color-light); font-size: 0.75rem; font-family: var(--second-font); margin-bottom: 0.75rem;">
                Detailed Case Study
              </span>
              <h2 id="cs-title" style="font-size: 2rem; color: var(--title-color); font-family: var(--second-font); margin-bottom: 0.35rem;">
                {{ p.name }}
              </h2>
              <p style="color: var(--first-color-light); font-size: 0.95rem;">
                {{ p.subtitle }}
              </p>
            </div>
            <button
              type="button"
              (click)="onClose()"
              aria-label="Close case study"
              style="background: var(--body-color); border: 1px solid hsla(var(--hue), 60%, 64%, 0.3); border-radius: 50%; width: 44px; height: 44px; display: grid; place-items: center; color: var(--title-color); cursor: pointer; font-size: 1.25rem;"
            >
              <i class="ri-close-line"></i>
            </button>
          </div>

          <!-- Tech stack pills -->
          <div style="display: flex; flex-wrap: wrap; gap: 0.4rem; margin-top: 1.25rem;">
            @for (tech of p.stack; track tech) {
              <span class="services__skill">{{ tech }}</span>
            }
          </div>

          <!-- Problem solved callout -->
          <div style="margin-top: 1.5rem; padding: 1.25rem; border-radius: 1.5rem; background-color: var(--body-color); border: 1px solid hsla(var(--hue), 60%, 64%, 0.2); font-size: 0.9rem; line-height: 1.6;">
            <strong style="color: var(--first-color-light);">Problem Solved: </strong>
            {{ p.problem }}
          </div>

          <!-- Case study sections -->
          <div style="margin-top: 2rem; display: grid; gap: 1.5rem;">
            @for (sec of p.caseStudy; track sec.title; let i = $index) {
              <section style="background-color: var(--body-color); border: 1px solid hsla(var(--hue), 60%, 64%, 0.15); border-radius: 1.5rem; padding: 1.5rem;">
                <h3 style="font-size: 1.15rem; color: var(--title-color); font-family: var(--second-font); display: flex; align-items: center; gap: 0.75rem; margin-bottom: 0.75rem;">
                  <span style="font-family: var(--second-font); font-size: 0.9rem; color: var(--first-color); font-weight: 700;">
                    0{{ i + 1 }}
                  </span>
                  <span>{{ sec.title }}</span>
                </h3>
                @if (sec.body) {
                  <p style="color: var(--text-color); font-size: 0.875rem; line-height: 1.6;">
                    {{ sec.body }}
                  </p>
                }
                @if (sec.bullets) {
                  <ul style="margin-top: 0.75rem; display: grid; gap: 0.5rem;">
                    @for (b of sec.bullets; track b) {
                      <li style="display: flex; align-items: flex-start; gap: 0.5rem; font-size: 0.85rem; color: var(--text-color);">
                        <i class="ri-checkbox-circle-line" style="color: var(--first-color); margin-top: 0.15rem;"></i>
                        <span>{{ b }}</span>
                      </li>
                    }
                  </ul>
                }
                @if (p.id === 'transportguru' && sec.title === 'Architecture') {
                  <div style="margin-top: 1.25rem; padding-top: 1rem; border-t: 1px solid hsla(var(--hue), 60%, 64%, 0.15);">
                    <app-architecture-diagram></app-architecture-diagram>
                  </div>
                }
              </section>
            }
          </div>

          <!-- Bottom Close Button -->
          <div style="margin-top: 2.5rem; text-align: center;">
            <button
              type="button"
              (click)="onClose()"
              class="button"
              style="cursor: pointer;"
            >
              Close Case Study <i class="ri-close-circle-line"></i>
            </button>
          </div>
        </div>
      }
    </dialog>
  `
})
export class CaseStudyDialogComponent {
  private portfolioService = inject(PortfolioService);
  private scrollService = inject(ScrollService);
  private platformId = inject(PLATFORM_ID);

  @ViewChild('dialogRef') dialogRef!: ElementRef<HTMLDialogElement>;

  readonly project = this.portfolioService.selectedProject;

  constructor() {
    effect(() => {
      const p = this.project();
      if (!isPlatformBrowser(this.platformId)) return;

      setTimeout(() => {
        const dialog = this.dialogRef?.nativeElement;
        if (!dialog) return;

        if (p && !dialog.open) {
          dialog.showModal();
          this.scrollService.stop();
        } else if (!p && dialog.open) {
          dialog.close();
          this.scrollService.start();
        }
      }, 0);
    });
  }

  onClose(): void {
    const dialog = this.dialogRef?.nativeElement;
    if (dialog?.open) {
      dialog.close();
    }
    this.portfolioService.closeCaseStudy();
    this.scrollService.start();
  }

  onBackdropClick(event: MouseEvent): void {
    if (event.target === this.dialogRef?.nativeElement) {
      this.onClose();
    }
  }
}
