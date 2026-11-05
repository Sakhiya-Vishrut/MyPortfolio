import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { PortfolioService } from '../../services/portfolio.service';
import { SectionHeaderComponent } from '../../shared/components/section-header.component';
import { TapeComponent } from '../../shared/components/tape.component';
import { RevealDirective } from '../../shared/directives/reveal.directive';

@Component({
  selector: 'app-experience',
  standalone: true,
  imports: [
    CommonModule,
    SectionHeaderComponent,
    TapeComponent,
    RevealDirective
  ],
  templateUrl: './experience.component.html',
  styleUrls: ['./experience.component.css']
})
export class ExperienceComponent {
  private portfolioService = inject(PortfolioService);

  readonly experiences = this.portfolioService.experiences;
  readonly growthPath = this.portfolioService.growthPath;
}
