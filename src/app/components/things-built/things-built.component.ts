import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { PortfolioService } from '../../services/portfolio.service';
import { RevealDirective } from '../../shared/directives/reveal.directive';

@Component({
  selector: 'app-things-built',
  standalone: true,
  imports: [CommonModule, RevealDirective],
  templateUrl: './things-built.component.html',
  styleUrls: ['./things-built.component.css']
})
export class ThingsBuiltComponent {
  private portfolioService = inject(PortfolioService);

  readonly githubBuiltItems = this.portfolioService.githubBuiltItems;
  readonly socialLinks = this.portfolioService.socialLinks;
}
