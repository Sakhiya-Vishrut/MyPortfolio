import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { PortfolioService } from '../../services/portfolio.service';
import { SectionHeaderComponent } from '../../shared/components/section-header.component';
import { TapeComponent } from '../../shared/components/tape.component';
import { TechPillComponent } from '../../shared/components/tech-pill.component';
import { SvgIconComponent } from '../../shared/components/svg-icon.component';
import { RevealDirective } from '../../shared/directives/reveal.directive';
import { ProjectItem } from '../../models/portfolio.models';

@Component({
  selector: 'app-projects',
  standalone: true,
  imports: [
    CommonModule,
    SectionHeaderComponent,
    TapeComponent,
    TechPillComponent,
    SvgIconComponent,
    RevealDirective
  ],
  templateUrl: './projects.component.html',
  styleUrls: ['./projects.component.css']
})
export class ProjectsComponent {
  private portfolioService = inject(PortfolioService);

  readonly projects = this.portfolioService.projects;
  readonly smallerProjects = this.portfolioService.smallerProjects;
  readonly socialLinks = this.portfolioService.socialLinks;

  openCaseStudy(project: ProjectItem): void {
    this.portfolioService.openCaseStudy(project);
  }
}
