import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { PortfolioService } from '../../services/portfolio.service';
import { SectionHeaderComponent } from '../../shared/components/section-header.component';
import { TapeComponent } from '../../shared/components/tape.component';

@Component({
  selector: 'app-education',
  standalone: true,
  imports: [
    CommonModule,
    SectionHeaderComponent,
    TapeComponent
  ],
  templateUrl: './education.component.html',
  styleUrls: ['./education.component.css']
})
export class EducationComponent {
  private portfolioService = inject(PortfolioService);

  readonly educationItems = this.portfolioService.educationItems;
}
