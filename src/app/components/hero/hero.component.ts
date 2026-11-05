import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { PortfolioService } from '../../services/portfolio.service';
import { SvgIconComponent } from '../../shared/components/svg-icon.component';
import { TapeComponent } from '../../shared/components/tape.component';
import { StarStickerComponent } from '../../shared/components/star-sticker.component';

@Component({
  selector: 'app-hero',
  standalone: true,
  imports: [
    CommonModule,
    SvgIconComponent,
    TapeComponent,
    StarStickerComponent
  ],
  templateUrl: './hero.component.html',
  styleUrls: ['./hero.component.css']
})
export class HeroComponent {
  private portfolioService = inject(PortfolioService);

  readonly coreTech = this.portfolioService.coreTech;
  readonly socialLinks = this.portfolioService.socialLinks;

  readonly floatChips = [
    { label: '.NET', top: '-6%', left: '-4%', delay: '0s' },
    { label: 'C#', top: '-8%', left: '84%', delay: '0.7s' },
    { label: 'API', top: '88%', left: '-3%', delay: '1.4s' },
    { label: 'SQL', top: '80%', left: '88%', delay: '2.1s' }
  ];
}
