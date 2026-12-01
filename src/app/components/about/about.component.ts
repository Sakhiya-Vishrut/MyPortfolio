import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { PortfolioService } from '../../services/portfolio.service';
import { RevealDirective } from '../../shared/directives/reveal.directive';

@Component({
  selector: 'app-about',
  standalone: true,
  imports: [CommonModule, RevealDirective],
  templateUrl: './about.component.html',
  styleUrls: ['./about.component.css']
})
export class AboutComponent {
  private portfolioService = inject(PortfolioService);

  readonly bioParagraphs = this.portfolioService.bioParagraphs;
  readonly skillPillars = this.portfolioService.skillPillars;
  readonly socialLinks = this.portfolioService.socialLinks;
}
