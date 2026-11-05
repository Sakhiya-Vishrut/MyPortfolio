import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { PortfolioService } from '../../services/portfolio.service';
import { SectionHeaderComponent } from '../../shared/components/section-header.component';
import { TapeComponent } from '../../shared/components/tape.component';
import { StarStickerComponent } from '../../shared/components/star-sticker.component';
import { RevealDirective } from '../../shared/directives/reveal.directive';

@Component({
  selector: 'app-about',
  standalone: true,
  imports: [
    CommonModule,
    SectionHeaderComponent,
    TapeComponent,
    StarStickerComponent,
    RevealDirective
  ],
  templateUrl: './about.component.html',
  styleUrls: ['./about.component.css']
})
export class AboutComponent {
  private portfolioService = inject(PortfolioService);

  readonly bioParagraphs = this.portfolioService.bioParagraphs;
  readonly skillPillars = this.portfolioService.skillPillars;
  readonly socialLinks = this.portfolioService.socialLinks;
}
