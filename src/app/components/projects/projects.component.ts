import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { PortfolioService } from '../../services/portfolio.service';
import { ProjectItem } from '../../models/portfolio.models';
import { RevealDirective } from '../../shared/directives/reveal.directive';

@Component({
  selector: 'app-projects',
  standalone: true,
  imports: [CommonModule, RevealDirective],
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
