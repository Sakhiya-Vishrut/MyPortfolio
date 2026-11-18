import { Component, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { PortfolioService } from '../../services/portfolio.service';

@Component({
  selector: 'app-experience',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './experience.component.html',
  styleUrls: ['./experience.component.css']
})
export class ExperienceComponent {
  private portfolioService = inject(PortfolioService);

  readonly experiences = this.portfolioService.experiences;
  readonly educationItems = this.portfolioService.educationItems;
  readonly growthPath = this.portfolioService.growthPath;

  activeTab = signal<'experience' | 'education'>('experience');

  setTab(tab: 'experience' | 'education'): void {
    this.activeTab.set(tab);
  }
}
