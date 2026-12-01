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
    :host {
      display: contents;
    }

    dialog.case-dialog {
      border: none;
      background: transparent;
      padding: 0;
      max-width: min(880px, 92vw);
      width: 100%;
      max-height: 88vh;
      margin: auto;
      overflow: hidden;
      border-radius: 2rem;
      box-shadow: 0 25px 80px rgba(0, 0, 0, 0.95), 0 0 50px rgba(176, 141, 87, 0.2);
      outline: none;
    }

    dialog.case-dialog::backdrop {
      background: rgba(18, 14, 12, 0.85);
      backdrop-filter: blur(16px);
      -webkit-backdrop-filter: blur(16px);
    }

    .case-container {
      display: flex;
      flex-direction: column;
      max-height: 88vh;
      background: radial-gradient(circle at 85% 10%, rgba(176, 141, 87, 0.16), transparent 50%),
                  linear-gradient(155deg, #2b231d, #1c1714);
      border: 1px solid rgba(176, 141, 87, 0.35);
      border-radius: 2rem;
      color: var(--text-color);
      overflow: hidden;
      position: relative;
    }

    /* Sticky Header */
    .case-header {
      position: sticky;
      top: 0;
      z-index: 20;
      display: flex;
      justify-content: space-between;
      align-items: flex-start;
      gap: 1.25rem;
      padding: 1.5rem 2rem 1.25rem 2rem;
      background: rgba(36, 29, 24, 0.96);
      backdrop-filter: blur(16px);
      -webkit-backdrop-filter: blur(16px);
      border-bottom: 1px solid rgba(176, 141, 87, 0.25);
    }

    .case-badge {
      display: inline-flex;
      align-items: center;
      gap: 0.4rem;
      padding: 0.3rem 0.85rem;
      border-radius: 2rem;
      background: rgba(176, 141, 87, 0.12);
      border: 1px solid var(--first-color);
      color: var(--first-color-light);
      font-size: 0.72rem;
      font-family: var(--second-font);
      font-weight: 600;
      letter-spacing: 0.05em;
      text-transform: uppercase;
      margin-bottom: 0.5rem;
    }

    .case-title {
      font-family: var(--second-font);
      font-size: clamp(1.4rem, 3.2vw, 2.2rem);
      font-weight: 800;
      color: var(--title-color);
      line-height: 1.2;
      margin-bottom: 0.35rem;
      letter-spacing: -0.01em;
    }

    .case-subtitle {
      font-family: var(--body-font);
      font-size: 0.92rem;
      font-weight: 500;
      color: var(--first-color-light);
      line-height: 1.4;
    }

    .case-actions {
      display: flex;
      align-items: center;
      gap: 0.75rem;
      flex-shrink: 0;
    }

    .case-btn-close {
      background: rgba(32, 27, 24, 0.85);
      border: 1px solid rgba(176, 141, 87, 0.4);
      border-radius: 50%;
      width: 42px;
      height: 42px;
      display: grid;
      place-items: center;
      color: var(--title-color);
      cursor: pointer;
      font-size: 1.35rem;
      transition: border-color 0.3s ease, background 0.3s ease, transform 0.3s ease, box-shadow 0.3s ease;
    }

    .case-btn-close:hover {
      border-color: var(--first-color);
      color: var(--first-color-light);
      background: rgba(176, 141, 87, 0.25);
      transform: scale(1.08);
      box-shadow: 0 0 18px rgba(176, 141, 87, 0.4);
    }

    .case-btn-github,
    .case-btn-live {
      display: inline-flex;
      align-items: center;
      gap: 0.4rem;
      padding: 0.55rem 1.1rem;
      border-radius: 2rem;
      background: rgba(32, 27, 24, 0.85);
      border: 1px solid rgba(176, 141, 87, 0.4);
      color: var(--title-color);
      font-family: var(--second-font);
      font-size: 0.78rem;
      font-weight: 600;
      text-decoration: none;
      transition: border-color 0.3s ease, color 0.3s ease, background 0.3s ease, transform 0.25s ease, box-shadow 0.3s ease;
    }

    .case-btn-github:hover {
      border-color: var(--first-color);
      color: var(--first-color-light);
      background: rgba(176, 141, 87, 0.2);
    }

    .case-btn-live {
      background: linear-gradient(135deg, rgba(176, 141, 87, 0.28), rgba(176, 141, 87, 0.14));
      border-color: var(--first-color);
      color: var(--first-color-light);
      font-weight: 700;
    }

    .case-btn-live:hover {
      background: rgba(176, 141, 87, 0.35);
      transform: translateY(-1px);
      box-shadow: 0 0 18px rgba(176, 141, 87, 0.35);
    }

    .case-live-banner {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 1rem;
      flex-wrap: wrap;
      margin-bottom: 1.75rem;
      padding: 1rem 1.35rem;
      border-radius: 1.25rem;
      background: linear-gradient(135deg, rgba(176, 141, 87, 0.18), rgba(32, 27, 24, 0.85));
      border: 1px solid var(--first-color);
      text-decoration: none;
      transition: transform 0.25s ease, box-shadow 0.3s ease;
    }

    .case-live-banner:hover {
      transform: translateY(-2px);
      box-shadow: 0 10px 26px rgba(176, 141, 87, 0.28);
    }

    .case-live-info {
      display: flex;
      flex-direction: column;
      gap: 0.25rem;
      min-width: 0;
    }

    .case-live-kicker {
      display: inline-flex;
      align-items: center;
      gap: 0.4rem;
      font-family: var(--second-font);
      font-size: 0.7rem;
      font-weight: 700;
      text-transform: uppercase;
      letter-spacing: 0.06em;
      color: var(--first-color-light);
    }

    .case-live-dot {
      width: 8px;
      height: 8px;
      border-radius: 50%;
      background: #4ade80;
      box-shadow: 0 0 8px rgba(74, 222, 128, 0.85);
      display: inline-block;
    }

    .case-live-url {
      font-family: var(--body-font);
      font-size: 0.98rem;
      font-weight: 700;
      color: var(--title-color);
      word-break: break-word;
      overflow-wrap: anywhere;
    }

    .case-live-cta {
      display: inline-flex;
      align-items: center;
      gap: 0.4rem;
      padding: 0.5rem 1rem;
      border-radius: 2rem;
      background: var(--first-color);
      color: #1c1613;
      font-family: var(--second-font);
      font-size: 0.76rem;
      font-weight: 700;
      white-space: nowrap;
    }

    /* Scrollable Body */
    .case-body {
      overflow-y: auto;
      padding: 1.75rem 2rem 2.25rem 2rem;
      flex: 1;
      scrollbar-width: thin;
      scrollbar-color: #493A2D #201B18;
    }

    .case-body::-webkit-scrollbar {
      width: 7px;
    }
    .case-body::-webkit-scrollbar-track {
      background: #201B18;
    }
    .case-body::-webkit-scrollbar-thumb {
      background: #493A2D;
      border-radius: 6px;
    }
    .case-body::-webkit-scrollbar-thumb:hover {
      background: #B08D57;
    }

    .case-tags {
      display: flex;
      flex-wrap: wrap;
      gap: 0.5rem;
      margin-bottom: 1.5rem;
    }

    .case-tag {
      background: rgba(32, 27, 24, 0.75);
      color: var(--title-color);
      border: 1px solid rgba(176, 141, 87, 0.32);
      padding: 0.35rem 0.85rem;
      border-radius: 2rem;
      font-size: 0.75rem;
      font-family: var(--second-font);
      font-weight: 600;
      letter-spacing: 0.02em;
    }

    /* Screenshot Gallery */
    .case-gallery {
      margin-bottom: 2rem;
      border-radius: 1.5rem;
      overflow: hidden;
      border: 1px solid rgba(176, 141, 87, 0.35);
      background: rgba(22, 17, 14, 0.9);
      box-shadow: 0 12px 35px rgba(0, 0, 0, 0.6);
    }

    .case-gallery-header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      gap: 0.75rem;
      padding: 0.85rem 1.25rem;
      border-bottom: 1px solid rgba(176, 141, 87, 0.2);
      background: rgba(36, 29, 24, 0.75);
    }

    .case-gallery-title {
      display: flex;
      align-items: center;
      gap: 0.5rem;
      font-family: var(--second-font);
      font-size: 0.82rem;
      font-weight: 700;
      color: var(--first-color-light);
      text-transform: uppercase;
      letter-spacing: 0.04em;
    }

    .case-gallery-counter {
      font-family: var(--second-font);
      font-size: 0.75rem;
      color: var(--first-color);
      font-weight: 700;
      padding: 0.2rem 0.65rem;
      border-radius: 1rem;
      background: rgba(176, 141, 87, 0.15);
      border: 1px solid rgba(176, 141, 87, 0.3);
      white-space: nowrap;
      flex-shrink: 0;
    }

    .case-gallery-preview {
      position: relative;
      width: 100%;
      aspect-ratio: 16 / 9;
      max-height: 410px;
      overflow: hidden;
      background: #0d0a09;
      display: flex;
      align-items: center;
      justify-content: center;
    }

    .case-gallery-img {
      width: 100%;
      height: 100%;
      object-fit: contain;
      background: #0f0c0a;
      transition: opacity 0.3s ease;
    }

    .case-gallery-caption-bar {
      padding: 0.9rem 1.25rem;
      background: rgba(24, 19, 16, 0.96);
      border-top: 1px solid rgba(176, 141, 87, 0.2);
      display: flex;
      flex-direction: column;
      gap: 0.4rem;
    }

    .case-gallery-badge {
      align-self: flex-start;
      display: inline-flex;
      align-items: center;
      gap: 0.3rem;
      padding: 0.25rem 0.65rem;
      border-radius: 1rem;
      background: rgba(176, 141, 87, 0.2);
      border: 1px solid var(--first-color);
      color: var(--first-color-light);
      font-family: var(--second-font);
      font-size: 0.7rem;
      font-weight: 700;
      letter-spacing: 0.04em;
    }

    .case-gallery-caption {
      font-family: var(--body-font);
      font-size: 0.84rem;
      color: var(--text-color);
      line-height: 1.5;
    }

    .case-gallery-thumbs {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(140px, 1fr));
      gap: 0.75rem;
      padding: 0.85rem 1.25rem;
      border-top: 1px solid rgba(176, 141, 87, 0.2);
      background: rgba(18, 14, 12, 0.98);
    }

    .case-gallery-thumbs.cols-3 {
      grid-template-columns: repeat(3, 1fr);
    }

    .case-gallery-thumbs.cols-4 {
      grid-template-columns: repeat(4, 1fr);
    }

    .case-gallery-thumb {
      position: relative;
      border-radius: 0.85rem;
      overflow: hidden;
      border: 2px solid rgba(176, 141, 87, 0.25);
      cursor: pointer;
      background: #120e0c;
      height: 76px;
      padding: 0;
      transition: border-color 0.25s ease, transform 0.25s ease, box-shadow 0.25s ease;
    }

    .case-gallery-thumb:hover {
      border-color: var(--first-color-light);
      transform: translateY(-2px);
    }

    .case-gallery-thumb.active {
      border-color: var(--first-color);
      box-shadow: 0 0 15px rgba(176, 141, 87, 0.5);
      transform: scale(1.02);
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
      padding: 0.2rem 0.35rem;
      background: rgba(0, 0, 0, 0.75);
      text-align: center;
    }

    .case-thumb-tag {
      font-family: var(--second-font);
      font-size: 0.65rem;
      font-weight: 700;
      color: var(--first-color-light);
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
      display: block;
    }

    .case-problem {
      margin-bottom: 1.75rem;
      padding: 1.35rem 1.6rem;
      border-radius: 1.5rem;
      background: rgba(176, 141, 87, 0.08);
      border: 1px solid rgba(176, 141, 87, 0.3);
      border-left: 4px solid var(--first-color);
      font-family: var(--body-font);
      font-size: 0.92rem;
      line-height: 1.65;
    }

    .case-problem-header {
      display: flex;
      align-items: center;
      gap: 0.5rem;
      margin-bottom: 0.4rem;
      color: var(--first-color-light);
      font-family: var(--second-font);
      font-size: 0.85rem;
      font-weight: 700;
      text-transform: uppercase;
      letter-spacing: 0.03em;
    }

    .case-sections {
      display: grid;
      gap: 1.25rem;
    }

    .case-card {
      background: rgba(32, 27, 24, 0.65);
      border: 1px solid rgba(176, 141, 87, 0.22);
      border-radius: 1.5rem;
      padding: 1.6rem;
      transition: border-color 0.3s ease;
    }

    .case-card:hover {
      border-color: rgba(176, 141, 87, 0.45);
    }

    .case-card-header {
      display: flex;
      align-items: center;
      gap: 0.75rem;
      margin-bottom: 0.75rem;
    }

    .case-step-num {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      width: 30px;
      height: 30px;
      border-radius: 50%;
      background: rgba(176, 141, 87, 0.15);
      border: 1px solid var(--first-color);
      color: var(--first-color-light);
      font-family: var(--second-font);
      font-size: 0.75rem;
      font-weight: 800;
      flex-shrink: 0;
    }

    .case-card-title {
      font-family: var(--second-font);
      font-size: 1.15rem;
      font-weight: 700;
      color: var(--title-color);
      margin: 0;
      line-height: 1.3;
    }

    .case-card-body {
      font-family: var(--body-font);
      font-size: 0.88rem;
      color: var(--text-color);
      line-height: 1.65;
    }

    .case-bullets {
      margin-top: 0.85rem;
      display: grid;
      gap: 0.55rem;
      list-style: none;
      padding: 0;
    }

    .case-bullet {
      display: flex;
      align-items: flex-start;
      gap: 0.6rem;
      font-family: var(--body-font);
      font-size: 0.86rem;
      color: var(--text-color);
      line-height: 1.55;
    }

    .case-bullet i {
      color: var(--first-color);
      font-size: 1.05rem;
      margin-top: 0.1rem;
      flex-shrink: 0;
    }

    .case-footer {
      margin-top: 2rem;
      display: flex;
      justify-content: center;
      align-items: center;
      gap: 1.25rem;
      flex-wrap: wrap;
      padding-top: 1.5rem;
      border-top: 1px solid rgba(176, 141, 87, 0.2);
    }

    @media screen and (max-width: 768px) {
      .case-header {
        padding: 1.15rem 1.15rem 0.9rem 1.15rem;
      }
      .case-badge {
        font-size: 0.64rem;
        padding: 0.25rem 0.65rem;
        border-radius: 1rem;
      }
      .case-body {
        padding: 1.15rem;
      }
      .case-title {
        font-size: 1.45rem !important;
      }
      .case-gallery-header {
        padding: 0.75rem 1rem;
      }
      .case-gallery-title {
        font-size: 0.72rem;
      }
      .case-gallery-preview {
        aspect-ratio: 16 / 9;
        max-height: none;
        height: auto;
      }
      .case-gallery-thumbs,
      .case-gallery-thumbs.cols-3,
      .case-gallery-thumbs.cols-4 {
        grid-template-columns: repeat(auto-fit, minmax(110px, 1fr));
      }
      .case-gallery-thumb {
        height: 58px;
      }
      .case-actions .case-btn-github span,
      .case-actions .case-btn-live span {
        display: none;
      }
      .case-btn-close {
        width: 36px;
        height: 36px;
        font-size: 1.2rem;
      }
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
                <i class="ri-sparkling-fill"></i>
                Detailed Case Study · {{ p.tag || (p.featured ? 'Flagship' : 'Enterprise') }}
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
                <span class="case-tag">{{ tech }}</span>
              }
            </div>

            <!-- Project Live Screenshot Gallery -->
            @if (p.images && p.images.length > 0) {
              <div class="case-gallery">
                <div class="case-gallery-header">
                  <div class="case-gallery-title">
                    <i class="ri-screenshot-2-line"></i>
                    <span>{{ p.galleryTitle || 'Live System UI Showcase' }}</span>
                  </div>
                  <span class="case-gallery-counter">
                    {{ activeImageIndex + 1 }} of {{ p.images.length }}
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
                    Live Client Production Website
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
                <span>Problem Statement &amp; Solution</span>
              </div>
              <p>{{ p.problem }}</p>
            </div>

            <!-- Key Features Summary -->
            @if (p.features && p.features.length > 0) {
              <section class="case-card" style="margin-bottom: 1.25rem;">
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
                    <div style="margin-top: 1.5rem; padding-top: 1.25rem; border-top: 1px solid rgba(176, 141, 87, 0.2);">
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
                class="button"
                style="cursor: pointer; padding: 0.75rem 1.75rem; font-size: 0.85rem;"
              >
                Close Case Study <i class="ri-close-circle-line"></i>
              </button>
              @if (p.liveUrl) {
                <a
                  [href]="p.liveUrl"
                  target="_blank"
                  rel="noopener noreferrer"
                  class="button"
                  style="padding: 0.75rem 1.75rem; font-size: 0.85rem;"
                >
                  Visit Live Website <i class="ri-external-link-line"></i>
                </a>
              }
              @if (p.github) {
                <a
                  [href]="p.github"
                  target="_blank"
                  rel="noopener noreferrer"
                  class="button"
                  style="padding: 0.75rem 1.75rem; font-size: 0.85rem; background: transparent; border: 1px solid var(--first-color); color: var(--first-color-light);"
                >
                  View Repository on GitHub <i class="ri-arrow-right-up-line"></i>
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
