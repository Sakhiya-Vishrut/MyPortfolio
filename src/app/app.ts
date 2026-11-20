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

  ngOnInit(): void {
    this.scrollService.init();
  }

  @HostListener('document:mousemove', ['$event'])
  onMouseMove(e: MouseEvent): void {
    if (isPlatformBrowser(this.platformId) && this.cursorRef) {
      const cursor = this.cursorRef.nativeElement;
      cursor.style.left = `${e.clientX}px`;
      cursor.style.top = `${e.clientY}px`;
      cursor.classList.add('cursor--active');
    }
  }

  @HostListener('document:mouseleave')
  onMouseLeave(): void {
    if (isPlatformBrowser(this.platformId) && this.cursorRef) {
      this.cursorRef.nativeElement.classList.remove('cursor--active');
    }
  }

  ngOnDestroy(): void {
    this.scrollService.destroy();
  }
}
