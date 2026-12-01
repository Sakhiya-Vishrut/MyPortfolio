import { Component, OnInit, OnDestroy, HostListener, ViewChild, ElementRef, inject, PLATFORM_ID } from '@angular/core';
import { CommonModule, isPlatformBrowser } from '@angular/common';
import { ScrollService } from './services/scroll.service';
import { HeaderComponent } from './components/header/header.component';
import { HeroComponent } from './components/hero/hero.component';
import { AboutComponent } from './components/about/about.component';
import { ProjectsComponent } from './components/projects/projects.component';
import { ExperienceComponent } from './components/experience/experience.component';
import { SkillsComponent } from './components/skills/skills.component';
import { HowIBuildComponent } from './components/how-i-build/how-i-build.component';
import { EducationComponent } from './components/education/education.component';
import { ThingsBuiltComponent } from './components/things-built/things-built.component';
import { ContactComponent } from './components/contact/contact.component';
import { CaseStudyDialogComponent } from './shared/components/case-study-dialog.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    CommonModule,
    HeaderComponent,
    HeroComponent,
    AboutComponent,
    ProjectsComponent,
    ExperienceComponent,
    SkillsComponent,
    HowIBuildComponent,
    EducationComponent,
    ThingsBuiltComponent,
    ContactComponent,
    CaseStudyDialogComponent
  ],
  templateUrl: './app.html',
  styleUrls: ['./app.css']
})
export class App implements OnInit, OnDestroy {
  private scrollService = inject(ScrollService);
  private platformId = inject(PLATFORM_ID);

  @ViewChild('cursorRef') cursorRef!: ElementRef<HTMLDivElement>;

  private touchTimeout: ReturnType<typeof setTimeout> | null = null;

  /** Controls scroll-to-top button visibility */
  showScrollTop = false;

  ngOnInit(): void {
    this.scrollService.init();
  }

  private updateCursor(clientX: number, clientY: number, target?: EventTarget | null, isTouch = false): void {
    if (!isPlatformBrowser(this.platformId) || !this.cursorRef?.nativeElement) return;

    const cursor = this.cursorRef.nativeElement;
    cursor.style.transform = `translate3d(calc(${clientX}px - 50%), calc(${clientY}px - 50%), 0)`;
    cursor.classList.add('cursor--active');

    if (target && target instanceof HTMLElement) {
      const isInteractive = !!target.closest('a, button, input, textarea, select, [role="button"], .button, .projects__card, .services__card, .case-tab');
      cursor.classList.toggle('cursor--hover', isInteractive);
    }

    if (isTouch) {
      if (this.touchTimeout) clearTimeout(this.touchTimeout);
      this.touchTimeout = setTimeout(() => {
        if (this.cursorRef?.nativeElement) {
          this.cursorRef.nativeElement.classList.remove('cursor--active', 'cursor--hover');
        }
      }, 1500);
    }
  }

  @HostListener('window:scroll')
  onWindowScroll(): void {
    if (isPlatformBrowser(this.platformId)) {
      this.showScrollTop = window.scrollY > 300;
    }
  }

  scrollToTop(): void {
    if (isPlatformBrowser(this.platformId)) {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }

  @HostListener('document:pointermove', ['$event'])
  onPointerMove(e: PointerEvent): void {
    this.updateCursor(e.clientX, e.clientY, e.target, e.pointerType === 'touch');
  }

  @HostListener('document:pointerdown', ['$event'])
  onPointerDown(e: PointerEvent): void {
    this.updateCursor(e.clientX, e.clientY, e.target, e.pointerType === 'touch');
  }

  @HostListener('document:touchstart', ['$event'])
  onTouchStart(e: TouchEvent): void {
    if (e.touches && e.touches.length > 0) {
      const touch = e.touches[0];
      this.updateCursor(touch.clientX, touch.clientY, e.target, true);
    }
  }

  @HostListener('document:touchmove', ['$event'])
  onTouchMove(e: TouchEvent): void {
    if (e.touches && e.touches.length > 0) {
      const touch = e.touches[0];
      this.updateCursor(touch.clientX, touch.clientY, e.target, true);
    }
  }

  @HostListener('document:mouseleave')
  onMouseLeave(): void {
    if (isPlatformBrowser(this.platformId) && this.cursorRef) {
      this.cursorRef.nativeElement.classList.remove('cursor--active', 'cursor--hover');
    }
  }

  ngOnDestroy(): void {
    this.scrollService.destroy();
    if (this.touchTimeout) {
      clearTimeout(this.touchTimeout);
    }
  }
}
