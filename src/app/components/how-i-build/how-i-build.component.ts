import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { PortfolioService } from '../../services/portfolio.service';

@Component({
  selector: 'app-how-i-build',
  standalone: true,
  imports: [CommonModule],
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
