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
import { SvgIconComponent } from './svg-icon.component';
import { TechPillComponent } from './tech-pill.component';
import { ArchitectureDiagramComponent } from './architecture-diagram.component';

@Component({
  selector: 'app-case-study-dialog',
  standalone: true,
  imports: [
    CommonModule,
    SvgIconComponent,
    TechPillComponent,
    ArchitectureDiagramComponent
  ],
  template: `
    <dialog
      #dialogRef
      (close)="onClose()"
      (click)="onBackdropClick($event)"
      aria-labelledby="cs-title"
      class="case-dialog"
    >
      @if (project(); as p) {
        <div
          data-lenis-prevent
          class="max-h-[100dvh] overflow-y-auto bg-(--color-canvas) p-6 sm:p-12"
        >
          <div class="mx-auto max-w-3xl">
            <!-- Header -->
            <div class="flex items-start justify-between gap-4">
              <div>
                <p class="font-marker text-2xl text-(--color-accent)">case study</p>
                <h2 id="cs-title" class="font-display text-4xl tracking-tight sm:text-6xl">
                  {{ p.name.toUpperCase() }}
                </h2>
                <p class="mt-1 text-sm font-medium text-(--color-ink)/70">
                  {{ p.subtitle }}
                </p>
              </div>
              <button
                type="button"
                (click)="onClose()"
                aria-label="Close case study"
                class="shrink-0 rounded-full bg-(--color-accent) p-2.5 text-(--color-canvas) focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-(--color-ink) focus-visible:ring-offset-2"
              >
                <app-svg-icon name="x" className="h-5 w-5"></app-svg-icon>
              </button>
            </div>

            <!-- Tech stack pills -->
            <div class="mt-5 flex flex-wrap gap-2">
              @for (tech of p.stack; track tech) {
                <app-tech-pill tone="dark">{{ tech }}</app-tech-pill>
              }
            </div>

            <!-- Problem solved callout -->
            <p class="mt-6 rounded-sm bg-(--color-paper) p-4 text-sm leading-relaxed shadow-sm">
              <strong class="text-(--color-accent)">Problem solved: </strong>
              {{ p.problem }}
            </p>

            <!-- Case study sections -->
            <div class="mt-8 space-y-8">
              @for (sec of p.caseStudy; track sec.title; let i = $index) {
                <section>
                  <h3 class="font-display text-2xl tracking-tight">
                    <span class="mr-3 font-marker text-(--color-accent)">
                      {{ padZero(i + 1) }}
                    </span>
                    {{ sec.title.toUpperCase() }}
                  </h3>
                  @if (sec.body) {
                    <p class="mt-2 leading-relaxed text-(--color-ink)/85">
                      {{ sec.body }}
                    </p>
                  }
                  @if (sec.bullets) {
                    <ul class="mt-2 grid gap-1.5 sm:grid-cols-2">
                      @for (b of sec.bullets; track b) {
                        <li class="flex gap-2 text-sm leading-relaxed text-(--color-ink)/85">
                          <span class="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-(--color-accent)"></span>
                          {{ b }}
                        </li>
                      }
                    </ul>
                  }
                  @if (p.id === 'transportguru' && sec.title === 'Architecture') {
                    <app-architecture-diagram></app-architecture-diagram>
                  }
                </section>
              }
            </div>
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

  padZero(num: number): string {
    return num.toString().padStart(2, '0');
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
