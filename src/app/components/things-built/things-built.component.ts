import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { PortfolioService } from '../../services/portfolio.service';

@Component({
  selector: 'app-things-built',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './things-built.component.html',
  styleUrls: ['./things-built.component.css']
})
export class ThingsBuiltComponent {
  private portfolioService = inject(PortfolioService);

  readonly githubBuiltItems = this.portfolioService.githubBuiltItems;
  readonly socialLinks = this.portfolioService.socialLinks;
}
