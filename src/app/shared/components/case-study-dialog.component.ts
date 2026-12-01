import {
  Component,
  ElementRef,
  ViewChild,
  HostListener,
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
  styles: [`
    :host { display: contents; }

    .case-container {
      display: flex;
      flex-direction: column;
      max-height: 88vh;
      background:
        radial-gradient(circle at 80% 0%, rgba(6, 182, 212, 0.14), transparent 50%),
        linear-gradient(155deg, #0b111c, #03050a);
      border: 1px solid rgba(255, 255, 255, 0.14);
      border-radius: 18px;
      color: var(--text-muted);
      overflow: hidden;
      position: relative;
    }

    .case-header {
      position: sticky;
      top: 0;
      z-index: 20;
      display: flex;
      justify-content: space-between;
      align-items: flex-start;
      gap: 1.25rem;
      padding: 1.35rem 1.75rem 1.15rem;
      background: rgba(4, 7, 13, 0.94);
      backdrop-filter: blur(16px);
      -webkit-backdrop-filter: blur(16px);
      border-bottom: 1px solid rgba(255, 255, 255, 0.085);
    }

    .case-badge {
      display: inline-flex;
      align-items: center;
      gap: 0.4rem;
      padding: 0.28rem 0.78rem;
      border-radius: 9999px;
      background: rgba(6, 182, 212, 0.1);
      border: 1px solid rgba(34, 211, 238, 0.35);
      color: var(--accent-cyan-bright);
      font-size: 0.7rem;
      font-family: var(--mono-font);
      font-weight: 600;
      letter-spacing: 0.06em;
      text-transform: uppercase;
      margin-bottom: 0.45rem;
    }

    .case-title {
      font-family: var(--font-display);
      font-size: clamp(1.35rem, 3vw, 2.05rem);
      font-weight: 800;
      color: #ffffff;
      line-height: 1.18;
      margin-bottom: 0.3rem;
    }

    .case-subtitle {
      font-size: 0.9rem;
      color: var(--text-muted);
      line-height: 1.4;
    }

    .case-actions {
      display: flex;
      align-items: center;
      gap: 0.65rem;
      flex-shrink: 0;
    }

    .case-btn-close {
      background: rgba(10, 16, 26, 0.9);
      border: 1px solid rgba(255, 255, 255, 0.16);
      border-radius: 50%;
      width: 40px;
      height: 40px;
      display: grid;
      place-items: center;
      color: var(--text-primary);
      cursor: pointer;
      font-size: 1.3rem;
      transition: border-color 0.25s ease, color 0.25s ease, background 0.25s ease;
    }

    .case-btn-close:hover {
      border-color: var(--accent-cyan-bright);
      color: #ffffff;
      background: rgba(6, 182, 212, 0.18);
    }

    .case-btn-github,
    .case-btn-live {
      display: inline-flex;
      align-items: center;
      gap: 0.4rem;
      padding: 0.5rem 1rem;
      border-radius: 9999px;
      background: rgba(10, 16, 26, 0.9);
      border: 1px solid rgba(255, 255, 255, 0.16);
      color: var(--text-primary);
      font-family: var(--mono-font);
      font-size: 0.74rem;
      font-weight: 600;
      transition: border-color 0.25s ease, color 0.25s ease, background 0.25s ease;
    }

    .case-btn-github:hover {
      border-color: var(--accent-cyan-bright);
      color: var(--accent-cyan-bright);
      background: rgba(6, 182, 212, 0.12);
    }

    .case-btn-live {
      background: rgba(16, 185, 129, 0.15);
      border-color: rgba(16, 185, 129, 0.45);
      color: #6ee7b7;
    }

    .case-btn-live:hover {
      background: rgba(16, 185, 129, 0.26);
    }

    .case-live-banner {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 1rem;
      flex-wrap: wrap;
      margin-bottom: 1.5rem;
      padding: 0.95rem 1.25rem;
      border-radius: 12px;
      background: rgba(16, 185, 129, 0.08);
      border: 1px solid rgba(16, 185, 129, 0.4);
    }

    .case-live-info {
      display: flex;
      flex-direction: column;
      gap: 0.2rem;
      min-width: 0;
    }

    .case-live-kicker {
      display: inline-flex;
      align-items: center;
      gap: 0.4rem;
      font-family: var(--mono-font);
      font-size: 0.68rem;
      font-weight: 700;
      letter-spacing: 0.08em;
      color: #6ee7b7;
    }

    .case-live-dot {
      width: 8px;
      height: 8px;
      border-radius: 50%;
      background: var(--accent-emerald);
      box-shadow: 0 0 8px rgba(16, 185, 129, 0.9);
      display: inline-block;
    }

    .case-live-url {
      font-family: var(--mono-font);
      font-size: 0.92rem;
      color: #ffffff;
      word-break: break-word;
    }

    .case-live-cta {
      display: inline-flex;
      align-items: center;
      gap: 0.4rem;
      padding: 0.48rem 0.95rem;
      border-radius: 9999px;
      background: #ffffff;
      color: #020408;
      font-family: var(--font-display);
      font-size: 0.75rem;
      font-weight: 700;
      white-space: nowrap;
    }

    .case-body {
      overflow-y: auto;
      padding: 1.5rem 1.75rem 2rem;
      flex: 1;
      scrollbar-width: thin;
      scrollbar-color: #1f2937 #03050a;
    }

    .case-tags {
      display: flex;
      flex-wrap: wrap;
      gap: 0.45rem;
      margin-bottom: 1.4rem;
    }

    .case-gallery {
      margin-bottom: 1.75rem;
      border-radius: 14px;
      overflow: hidden;
      border: 1px solid rgba(255, 255, 255, 0.12);
      background: #02050b;
    }

    .case-gallery-header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      gap: 0.75rem;
      padding: 0.8rem 1.15rem;
      border-bottom: 1px solid rgba(255, 255, 255, 0.08);
      background: rgba(7, 11, 18, 0.9);
    }

    .case-gallery-title {
      display: flex;
      align-items: center;
      gap: 0.5rem;
      font-family: var(--mono-font);
      font-size: 0.76rem;
      font-weight: 600;
      color: var(--accent-cyan-bright);
      letter-spacing: 0.05em;
    }

    .case-gallery-counter {
      font-family: var(--mono-font);
      font-size: 0.72rem;
      color: var(--text-primary);
      padding: 0.2rem 0.6rem;
      border-radius: 9999px;
      background: rgba(6, 182, 212, 0.12);
      border: 1px solid rgba(34, 211, 238, 0.3);
      white-space: nowrap;
    }

    .case-gallery-preview {
      width: 100%;
      aspect-ratio: 16 / 9;
      max-height: 410px;
      background: #010306;
      display: flex;
      align-items: center;
      justify-content: center;
    }

    .case-gallery-img {
      width: 100%;
      height: 100%;
      object-fit: contain;
    }

    .case-gallery-caption-bar {
      padding: 0.85rem 1.15rem;
      background: rgba(5, 8, 14, 0.96);
      border-top: 1px solid rgba(255, 255, 255, 0.08);
      display: flex;
      flex-direction: column;
      gap: 0.35rem;
    }

    .case-gallery-badge {
      align-self: flex-start;
      display: inline-flex;
      align-items: center;
      gap: 0.3rem;
      padding: 0.22rem 0.6rem;
      border-radius: 9999px;
      background: rgba(16, 185, 129, 0.14);
      border: 1px solid rgba(16, 185, 129, 0.45);
      color: #6ee7b7;
      font-family: var(--mono-font);
      font-size: 0.68rem;
      font-weight: 600;
    }

    .case-gallery-caption {
      font-size: 0.84rem;
      color: var(--text-muted);
      line-height: 1.5;
    }

    .case-gallery-thumbs {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(130px, 1fr));
      gap: 0.7rem;
      padding: 0.85rem 1.15rem;
      border-top: 1px solid rgba(255, 255, 255, 0.08);
      background: #020408;
    }

    .case-gallery-thumbs.cols-3 { grid-template-columns: repeat(3, 1fr); }
    .case-gallery-thumbs.cols-4 { grid-template-columns: repeat(4, 1fr); }

    .case-gallery-thumb {
      position: relative;
      border-radius: 9px;
      overflow: hidden;
      border: 1.5px solid rgba(255, 255, 255, 0.14);
      cursor: pointer;
      background: #03060c;
      height: 74px;
      transition: border-color 0.25s ease, transform 0.25s ease;
    }

    .case-gallery-thumb:hover {
      border-color: var(--accent-cyan-bright);
      transform: translateY(-2px);
    }

    .case-gallery-thumb.active {
      border-color: var(--accent-cyan-bright);
      box-shadow: 0 0 14px rgba(6, 182, 212, 0.45);
    }

    .case-gallery-thumb img {
      width: 100%;
      height: 100%;
      object-fit: cover;
      object-position: center top;
    }

    .case-thumb-info {
      position: absolute;
      bottom: 0;
      left: 0;
      right: 0;
      padding: 0.18rem 0.35rem;
      background: rgba(0, 2, 6, 0.82);
      text-align: center;
    }

    .case-thumb-tag {
      font-family: var(--mono-font);
      font-size: 0.62rem;
      color: var(--accent-cyan-bright);
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
      display: block;
    }

    .case-problem {
      margin-bottom: 1.5rem;
      padding: 1.25rem 1.45rem;
      border-radius: 12px;
      background: rgba(6, 182, 212, 0.06);
      border: 1px solid rgba(34, 211, 238, 0.25);
      border-left: 3px solid var(--accent-cyan-bright);
      font-size: 0.91rem;
      line-height: 1.65;
      color: var(--text-primary);
    }

    .case-problem-header {
      display: flex;
      align-items: center;
      gap: 0.45rem;
      margin-bottom: 0.35rem;
      color: var(--accent-cyan-bright);
      font-family: var(--mono-font);
      font-size: 0.74rem;
      font-weight: 700;
      letter-spacing: 0.06em;
    }

    .case-sections {
      display: grid;
      gap: 1.1rem;
    }

    .case-card {
      background: rgba(7, 11, 18, 0.8);
      border: 1px solid rgba(255, 255, 255, 0.09);
      border-radius: 12px;
      padding: 1.35rem;
    }

    .case-card:hover {
      border-color: rgba(34, 211, 238, 0.3);
    }

    .case-card-header {
      display: flex;
      align-items: center;
      gap: 0.7rem;
      margin-bottom: 0.65rem;
    }

    .case-step-num {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      width: 28px;
      height: 28px;
      border-radius: 50%;
      background: rgba(6, 182, 212, 0.12);
      border: 1px solid rgba(34, 211, 238, 0.45);
      color: var(--accent-cyan-bright);
      font-family: var(--mono-font);
      font-size: 0.72rem;
      font-weight: 700;
      flex-shrink: 0;
    }

    .case-card-title {
      font-family: var(--font-display);
      font-size: 1.1rem;
      font-weight: 700;
      color: var(--text-primary);
      margin: 0;
    }

    .case-card-body {
      font-size: 0.875rem;
      color: var(--text-muted);
      line-height: 1.65;
    }

    .case-bullets {
      margin-top: 0.7rem;
      display: grid;
      gap: 0.5rem;
    }

    .case-bullet {
      display: flex;
      align-items: flex-start;
      gap: 0.55rem;
      font-size: 0.855rem;
      color: #cbd5e1;
      line-height: 1.55;
    }

    .case-bullet i {
      color: var(--accent-emerald);
      font-size: 1rem;
      margin-top: 0.1rem;
      flex-shrink: 0;
    }

    .case-footer {
      margin-top: 1.75rem;
      display: flex;
      justify-content: center;
      align-items: center;
      gap: 0.9rem;
      flex-wrap: wrap;
      padding-top: 1.35rem;
      border-top: 1px solid rgba(255, 255, 255, 0.085);
    }

    @media screen and (max-width: 768px) {
      .case-header { padding: 1rem 1.1rem 0.85rem; }
      .case-body { padding: 1.1rem; }
      .case-gallery-thumbs,
      .case-gallery-thumbs.cols-3,
      .case-gallery-thumbs.cols-4 { grid-template-columns: repeat(auto-fit, minmax(105px, 1fr)); }
      .case-gallery-thumb { height: 56px; }
      .case-actions .case-btn-github span,
      .case-actions .case-btn-live span { display: none; }
      .case-btn-close { width: 34px; height: 34px; font-size: 1.15rem; }
    }
  `],
  template: `
    <dialog
      #dialogRef
      class="case-dialog"
      (close)="onClose()"
      (click)="onBackdropClick($event)"
      aria-labelledby="cs-title"
    >
      @if (project(); as p) {
        <div data-lenis-prevent class="case-container">
          <!-- Sticky Header -->
          <div class="case-header">
            <div>
              <span class="case-badge">
                <i class="ri-cpu-line"></i>
                CASE STUDY · {{ p.tag || (p.featured ? 'Flagship' : 'Enterprise') }}
              </span>
              <h2 id="cs-title" class="case-title">
                {{ p.name }}
              </h2>
              <p class="case-subtitle">
                {{ p.subtitle }}
              </p>
            </div>

            <div class="case-actions">
              @if (p.liveUrl) {
                <a
                  [href]="p.liveUrl"
                  target="_blank"
                  rel="noopener noreferrer"
                  class="case-btn-live"
                  aria-label="Open live website"
                >
                  <i class="ri-global-line"></i> <span>Live Site</span>
                </a>
              }
              @if (p.github) {
                <a
                  [href]="p.github"
                  target="_blank"
                  rel="noopener noreferrer"
                  class="case-btn-github"
                  aria-label="View source code on GitHub"
                >
                  <i class="ri-github-line"></i> <span>Source Code</span>
                </a>
              }
              <button
                type="button"
                (click)="onClose()"
                aria-label="Close case study"
                class="case-btn-close"
              >
                <i class="ri-close-line"></i>
              </button>
            </div>
          </div>

          <!-- Scrollable Body -->
          <div class="case-body">
            <!-- Tech stack pills -->
            <div class="case-tags">
              @for (tech of p.stack; track tech) {
                <span class="q-pill">
                  <span class="q-pill-dot"></span>
                  {{ tech }}
                </span>
              }
            </div>

            <!-- Project Live Screenshot Gallery -->
            @if (p.images && p.images.length > 0) {
              <div class="case-gallery">
                <div class="case-gallery-header">
                  <div class="case-gallery-title">
                    <i class="ri-screenshot-2-line"></i>
                    <span>{{ p.galleryTitle || 'LIVE SYSTEM UI' }}</span>
                  </div>
                  <span class="case-gallery-counter">
                    {{ activeImageIndex + 1 }} / {{ p.images.length }}
                  </span>
                </div>

                <div class="case-gallery-preview">
                  <img
                    [src]="p.images[activeImageIndex].url"
                    [alt]="p.images[activeImageIndex].caption"
                    class="case-gallery-img"
                  />
                </div>

                <div class="case-gallery-caption-bar">
                  <span class="case-gallery-badge">
                    <i class="ri-checkbox-circle-fill"></i> {{ p.images[activeImageIndex].tag }}
                  </span>
                  <p class="case-gallery-caption">
                    {{ p.images[activeImageIndex].caption }}
                  </p>
                </div>

                <div class="case-gallery-thumbs" [class.cols-3]="p.images.length === 5 || p.images.length === 6" [class.cols-4]="p.images.length >= 7">
                  @for (img of p.images; track img.url; let idx = $index) {
                    <button
                      type="button"
                      class="case-gallery-thumb"
                      [class.active]="activeImageIndex === idx"
                      (click)="setActiveImage(idx)"
                      [attr.aria-label]="'View ' + img.tag"
                    >
                      <img [src]="img.url" [alt]="img.tag" />
                      <div class="case-thumb-info">
                        <span class="case-thumb-tag">{{ img.tag }}</span>
                      </div>
                    </button>
                  }
                </div>
              </div>
            }

            <!-- Live Deployment Banner -->
            @if (p.liveUrl) {
              <a
                [href]="p.liveUrl"
                target="_blank"
                rel="noopener noreferrer"
                class="case-live-banner"
              >
                <div class="case-live-info">
                  <span class="case-live-kicker">
                    <span class="case-live-dot"></span>
                    LIVE CLIENT PRODUCTION WEBSITE
                  </span>
                  <strong class="case-live-url">{{ p.liveUrl }}</strong>
                </div>
                <span class="case-live-cta">
                  Visit Live Site <i class="ri-external-link-line"></i>
                </span>
              </a>
            }

            <!-- Problem Solved Callout -->
            <div class="case-problem">
              <div class="case-problem-header">
                <i class="ri-lightbulb-flash-line"></i>
                <span>PROBLEM STATEMENT &amp; SOLUTION</span>
              </div>
              <p>{{ p.problem }}</p>
            </div>

            <!-- Key Features Summary -->
            @if (p.features && p.features.length > 0) {
              <section class="case-card" style="margin-bottom: 1.1rem;">
                <div class="case-card-header">
                  <span class="case-step-num"><i class="ri-list-check-2"></i></span>
                  <h3 class="case-card-title">Key Features &amp; Functionality</h3>
                </div>
                <ul class="case-bullets">
                  @for (feat of p.features; track feat) {
                    <li class="case-bullet">
                      <i class="ri-checkbox-circle-fill"></i>
                      <span>{{ feat }}</span>
                    </li>
                  }
                </ul>
              </section>
            }

            <!-- Detailed Case Study Sections -->
            <div class="case-sections">
              @for (sec of p.caseStudy; track sec.title; let i = $index) {
                <section class="case-card">
                  <div class="case-card-header">
                    <span class="case-step-num">0{{ i + 1 }}</span>
                    <h3 class="case-card-title">{{ sec.title }}</h3>
                  </div>

                  @if (sec.body) {
                    <p class="case-card-body">
                      {{ sec.body }}
                    </p>
                  }

                  @if (sec.bullets) {
                    <ul class="case-bullets">
                      @for (b of sec.bullets; track b) {
                        <li class="case-bullet">
                          <i class="ri-checkbox-circle-fill"></i>
                          <span>{{ b }}</span>
                        </li>
                      }
                    </ul>
                  }

                  @if ((p.id === 'logistic-management' || p.id === 'Logistic Management') && sec.title.includes('Architecture')) {
                    <div style="margin-top: 1.25rem; padding-top: 1.15rem; border-top: 1px solid rgba(255, 255, 255, 0.08);">
                      <app-architecture-diagram></app-architecture-diagram>
                    </div>
                  }
                </section>
              }
            </div>

            <!-- Footer Action Buttons -->
            <div class="case-footer">
              <button
                type="button"
                (click)="onClose()"
                class="q-btn-glass"
              >
                Close Case Study <i class="ri-close-circle-line"></i>
              </button>
              @if (p.liveUrl) {
                <a
                  [href]="p.liveUrl"
                  target="_blank"
                  rel="noopener noreferrer"
                  class="q-btn-solid"
                >
                  Visit Live Website <i class="ri-external-link-line"></i>
                </a>
              }
              @if (p.github) {
                <a
                  [href]="p.github"
                  target="_blank"
                  rel="noopener noreferrer"
                  class="q-btn-star"
                >
                  <span>View Repository on GitHub</span>
                  <i class="ri-arrow-right-up-line"></i>
                </a>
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
  activeImageIndex = 0;

  constructor() {
    effect(() => {
      const p = this.project();
      this.activeImageIndex = 0;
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

  setActiveImage(index: number): void {
    this.activeImageIndex = index;
  }

  @HostListener('window:keydown.escape')
  onEscape(): void {
    if (this.project()) {
      this.onClose();
    }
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
