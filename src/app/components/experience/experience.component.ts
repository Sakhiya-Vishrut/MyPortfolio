import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { PortfolioService } from '../../services/portfolio.service';
import { RevealDirective } from '../../shared/directives/reveal.directive';

@Component({
  selector: 'app-experience',
  standalone: true,
  imports: [CommonModule, RevealDirective],
  templateUrl: './experience.component.html',
  styleUrls: ['./experience.component.css']
})
export class ExperienceComponent {
  private portfolioService = inject(PortfolioService);

  readonly experiences = this.portfolioService.experiences;
  readonly growthPath = this.portfolioService.growthPath;
  readonly growthWeights = [95, 94, 91, 95];
}
