import { ChangeDetectionStrategy, Component, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { PortfolioService } from '../../services/portfolio.service';
import { ScrollService } from '../../services/scroll.service';
import { RevealDirective } from '../../shared/directives/reveal.directive';
import {
  AsteroidBeltPlanetComponent,
  BeltPlanetParams,
} from '../../shared/components/asteroid-belt-planet.component';

interface FooterNavLink {
  label: string;
  href: string;
}

@Component({
  selector: 'app-footer',
  standalone: true,
  imports: [CommonModule, RevealDirective, AsteroidBeltPlanetComponent],
  templateUrl: './footer.component.html',
  styleUrls: ['./footer.component.css'],
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class FooterComponent {
  private readonly portfolioService = inject(PortfolioService);
  private readonly scrollService = inject(ScrollService);

  readonly socialLinks = this.portfolioService.socialLinks;
  readonly copied = signal<boolean>(false);

  readonly beltParams: Partial<BeltPlanetParams> = {
    ink: '#ecebe7',
    background: '#000101',
    center: [0.54, 0.56],
    size: 0.90,
    tilt: 21,
    roll: 24,
    stipple: 'dither',
    stippleSize: 1,
    levels: 5,
    exposure: 0.78,
    grain: 0.82,
  };

  readonly quickLinks: FooterNavLink[] = [
    { label: 'Home', href: '#top' },
    { label: 'About', href: '#about' },
    { label: 'Skills', href: '#skills' },
    { label: 'Projects', href: '#projects' },
    { label: 'Services', href: '#methodology' },
    { label: 'Contact', href: '#contact' }
  ];

  readonly exploreLinks: FooterNavLink[] = [
    { label: 'Experience', href: '#experience' },
    { label: 'Education', href: '#education' },
    { label: 'Engineering Process', href: '#methodology' },
    { label: 'Open Source Archive', href: '#built' }
  ];

  copyEmail(): void {
    if (typeof navigator !== 'undefined' && navigator.clipboard) {
      navigator.clipboard.writeText(this.socialLinks.email).then(() => {
        this.copied.set(true);
        setTimeout(() => this.copied.set(false), 2400);
      });
    }
  }

  scrollToTop(): void {
    this.scrollService.scrollTo(0, 0);
  }
}
