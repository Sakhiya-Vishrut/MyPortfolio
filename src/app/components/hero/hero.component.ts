import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { PortfolioService } from '../../services/portfolio.service';

@Component({
  selector: 'app-hero',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './hero.component.html',
  styleUrls: ['./hero.component.css']
})
export class HeroComponent {
  private portfolioService = inject(PortfolioService);

  readonly socialLinks = this.portfolioService.socialLinks;
  readonly coreTech = this.portfolioService.coreTech;
  readonly projectsCount = this.portfolioService.projects.length;
  readonly marqueeItems = [
    ...this.portfolioService.coreTech,
    'Entity Framework Core',
    'ASP.NET Core MVC',
    'TypeScript',
    'WPF / Desktop AI',
    'Docker'
  ];
}
