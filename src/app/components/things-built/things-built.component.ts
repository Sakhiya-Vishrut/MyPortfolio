import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { PortfolioService } from '../../services/portfolio.service';
import { SectionHeaderComponent } from '../../shared/components/section-header.component';
import { SvgIconComponent } from '../../shared/components/svg-icon.component';

@Component({
  selector: 'app-things-built',
  standalone: true,
  imports: [
    CommonModule,
    SectionHeaderComponent,
    SvgIconComponent
  ],
  templateUrl: './things-built.component.html',
  styleUrls: ['./things-built.component.css']
})
export class ThingsBuiltComponent {
  private portfolioService = inject(PortfolioService);

  readonly githubBuiltItems = this.portfolioService.githubBuiltItems;
  readonly socialLinks = this.portfolioService.socialLinks;
}
