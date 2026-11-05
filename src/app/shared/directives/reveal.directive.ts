import { Directive, ElementRef, Input, OnInit, OnDestroy, PLATFORM_ID, inject } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';

@Directive({
  selector: '[appReveal]',
  standalone: true
})
export class RevealDirective implements OnInit, OnDestroy {
  private el = inject(ElementRef);
  private platformId = inject(PLATFORM_ID);
  private observer: IntersectionObserver | null = null;

  @Input() revealRot?: string;
  @Input() revealDelay?: string;

  ngOnInit(): void {
    const nativeEl = this.el.nativeElement as HTMLElement;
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

    this.observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          nativeEl.classList.add('is-visible');
          this.observer?.disconnect();
        }
      },
      { threshold: 0.12 }
    );

    this.observer.observe(nativeEl);
  }

  ngOnDestroy(): void {
    this.observer?.disconnect();
  }
}
