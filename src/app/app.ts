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
import { FooterComponent } from './components/footer/footer.component';
import { CaseStudyDialogComponent } from './shared/components/case-study-dialog.component';
import { TronBackgroundComponent } from './shared/components/tron-background.component';
import { SectionDividerComponent } from './shared/components/section-divider.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    CommonModule,
    TronBackgroundComponent,
    SectionDividerComponent,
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
    FooterComponent,
    CaseStudyDialogComponent
  ],
  templateUrl: './app.html',
  styleUrls: ['./app.css']
})
export class App implements OnInit, OnDestroy {
  private scrollService = inject(ScrollService);
  private platformId = inject(PLATFORM_ID);

  @ViewChild('cursorRef') cursorRef!: ElementRef<HTMLDivElement>;

  showScrollTop = false;

  ngOnInit(): void {
    this.scrollService.init();
  }

  private updateCursor(clientX: number, clientY: number, target?: EventTarget | null): void {
    if (!isPlatformBrowser(this.platformId) || !this.cursorRef?.nativeElement) return;

    const cursor = this.cursorRef.nativeElement;
    cursor.style.transform = `translate3d(calc(${clientX}px - 50%), calc(${clientY}px - 50%), 0)`;
    cursor.classList.add('cursor--active');

    if (target && target instanceof HTMLElement) {
      const isInteractive = !!target.closest('a, button, input, textarea, select, [role="button"], .q-bezel, .projects__card, .case-tab');
      cursor.classList.toggle('cursor--hover', isInteractive);
    }
  }

  @HostListener('window:scroll')
  onWindowScroll(): void {
    if (isPlatformBrowser(this.platformId)) {
      this.showScrollTop = window.scrollY > 320;
    }
  }

  scrollToTop(): void {
    if (isPlatformBrowser(this.platformId)) {
      this.scrollService.scrollTo(0, 0);
    }
  }

  @HostListener('document:pointermove', ['$event'])
  onPointerMove(e: PointerEvent): void {
    if (e.pointerType !== 'touch') {
      this.updateCursor(e.clientX, e.clientY, e.target);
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
  }
}
