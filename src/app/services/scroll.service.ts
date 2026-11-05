import { Injectable, PLATFORM_ID, inject } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import Lenis from 'lenis';

@Injectable({
  providedIn: 'root'
})
export class ScrollService {
  private platformId = inject(PLATFORM_ID);
  private lenis: Lenis | null = null;
  private rafId: number | null = null;

  init(): void {
    if (!isPlatformBrowser(this.platformId)) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (!prefersReducedMotion) {
      this.lenis = new Lenis({
        duration: 1
      });

      const raf = (time: number) => {
        this.lenis?.raf(time);
        this.rafId = requestAnimationFrame(raf);
      };
      this.rafId = requestAnimationFrame(raf);
    }

    document.addEventListener('click', this.handleAnchorClick);
  }

  private handleAnchorClick = (e: MouseEvent): void => {
    const target = (e.target as HTMLElement).closest('a[href^="#"]');
    if (!target) return;

    const href = target.getAttribute('href');
    if (!href || href === '#') return;

    const element = href === '#top' ? 0 : document.querySelector(href);
    if (element !== null) {
      e.preventDefault();
      if (this.lenis) {
        this.lenis.scrollTo(element as HTMLElement | number, { offset: -64 });
      } else {
        if (typeof element === 'number') {
          window.scrollTo({ top: 0, behavior: 'smooth' });
        } else {
          const rect = element.getBoundingClientRect();
          const top = window.scrollY + rect.top - 64;
          window.scrollTo({ top, behavior: 'smooth' });
        }
      }
      history.replaceState(null, '', href);
    }
  };

  scrollTo(target: string | number | HTMLElement, offset: number = -64): void {
    if (!isPlatformBrowser(this.platformId)) return;
    if (this.lenis) {
      this.lenis.scrollTo(target as HTMLElement | number, { offset });
    } else {
      if (typeof target === 'number') {
        window.scrollTo({ top: target, behavior: 'smooth' });
      } else if (typeof target === 'string') {
        const el = document.querySelector(target);
        if (el) {
          const top = window.scrollY + el.getBoundingClientRect().top + offset;
          window.scrollTo({ top, behavior: 'smooth' });
        }
      } else if (target instanceof HTMLElement) {
        const top = window.scrollY + target.getBoundingClientRect().top + offset;
        window.scrollTo({ top, behavior: 'smooth' });
      }
    }
  }

  stop(): void {
    this.lenis?.stop();
    document.body.style.overflow = 'hidden';
  }

  start(): void {
    this.lenis?.start();
    document.body.style.overflow = '';
  }

  destroy(): void {
    if (this.rafId !== null) {
      cancelAnimationFrame(this.rafId);
    }
    document.removeEventListener('click', this.handleAnchorClick);
    this.lenis?.destroy();
    this.lenis = null;
  }
}
