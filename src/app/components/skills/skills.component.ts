import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { PortfolioService } from '../../services/portfolio.service';
import { SectionHeaderComponent } from '../../shared/components/section-header.component';
import { TapeComponent } from '../../shared/components/tape.component';
import { StarStickerComponent } from '../../shared/components/star-sticker.component';
import { RevealDirective } from '../../shared/directives/reveal.directive';

@Component({
  selector: 'app-skills',
  standalone: true,
  imports: [
    CommonModule,
    SectionHeaderComponent,
    TapeComponent,
    StarStickerComponent,
    RevealDirective
  ],
  templateUrl: './skills.component.html',
  styleUrls: ['./skills.component.css']
})
export class SkillsComponent {
  private portfolioService = inject(PortfolioService);

  readonly skillCategories = this.portfolioService.skillCategories;
}
