import { Directive, ElementRef, Input, OnInit, OnDestroy, PLATFORM_ID, inject, NgZone } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';

@Directive({
  selector: '[appReveal]',
  standalone: true
})
export class RevealDirective implements OnInit, OnDestroy {
  private readonly el = inject(ElementRef<HTMLElement>);
  private readonly platformId = inject(PLATFORM_ID);
  private readonly ngZone = inject(NgZone);
  private observer: IntersectionObserver | null = null;
  private onScrollBound: (() => void) | null = null;

  @Input() revealRot?: string;
  @Input() revealDelay?: string;

  ngOnInit(): void {
    const nativeEl = this.el.nativeElement;
    nativeEl.classList.add('reveal');

    if (this.revealRot) {
      nativeEl.style.setProperty('--reveal-rot', this.revealRot);
    }
    if (this.revealDelay) {
      nativeEl.style.setProperty('--reveal-delay', this.revealDelay);
    }

    if (!isPlatformBrowser(this.platformId) || !('IntersectionObserver' in window)) {
      nativeEl.classList.add('is-visible');
      return;
    }

    const markVisible = () => {
      nativeEl.classList.add('is-visible');
      this.cleanup();
    };

    const isReached = () => {
      const rect = nativeEl.getBoundingClientRect();
      return rect.top <= (window.innerHeight || document.documentElement.clientHeight) + 120;
    };

    this.ngZone.runOutsideAngular(() => {
      if (isReached()) {
        markVisible();
        return;
      }

      this.observer = new IntersectionObserver(
        (entries) => {
          for (const entry of entries) {
            if (entry.isIntersecting || isReached()) {
              markVisible();
              break;
            }
          }
        },
        { threshold: 0.01, rootMargin: '120px 0px' }
      );
      this.observer.observe(nativeEl);

      this.onScrollBound = () => {
        if (isReached()) markVisible();
      };
      window.addEventListener('scroll', this.onScrollBound, { passive: true });
    });
  }

  private cleanup(): void {
    this.observer?.disconnect();
    this.observer = null;
    if (this.onScrollBound) {
      window.removeEventListener('scroll', this.onScrollBound);
      this.onScrollBound = null;
    }
  }

  ngOnDestroy(): void {
    this.cleanup();
  }
}
