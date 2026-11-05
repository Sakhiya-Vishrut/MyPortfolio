import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { PortfolioService } from '../../services/portfolio.service';
import { SectionHeaderComponent } from '../../shared/components/section-header.component';
import { RevealDirective } from '../../shared/directives/reveal.directive';

@Component({
  selector: 'app-how-i-build',
  standalone: true,
  imports: [
    CommonModule,
    SectionHeaderComponent,
    RevealDirective
  ],
  templateUrl: './how-i-build.component.html',
  styleUrls: ['./how-i-build.component.css']
})
export class HowIBuildComponent {
  private portfolioService = inject(PortfolioService);

  readonly workflowSteps = this.portfolioService.workflowSteps;

  padZero(num: number): string {
    return num.toString().padStart(2, '0');
  }
}
