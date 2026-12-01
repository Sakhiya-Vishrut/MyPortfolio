import { Component, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { PortfolioService } from '../../services/portfolio.service';
import { RevealDirective } from '../../shared/directives/reveal.directive';

interface StatusMessage {
  kind: 'ok' | 'err';
  text: string;
}

@Component({
  selector: 'app-contact',
  standalone: true,
  imports: [CommonModule, FormsModule, RevealDirective],
  templateUrl: './contact.component.html',
  styleUrls: ['./contact.component.css']
})
export class ContactComponent {
  private portfolioService = inject(PortfolioService);

  readonly socialLinks = this.portfolioService.socialLinks;

  copied = signal<boolean>(false);

  formData = {
    name: '',
    email: '',
    subject: '',
    message: ''
  };

  errors: Record<string, string> = {};
  statusMessage: StatusMessage | null = null;

  copyEmail(): void {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(this.socialLinks.email).then(() => {
        this.copied.set(true);
        setTimeout(() => this.copied.set(false), 2500);
      });
    }
  }

  onInputChange(field: string): void {
    if (this.errors[field]) {
      delete this.errors[field];
    }
  }

  validate(): Record<string, string> {
    const errs: Record<string, string> = {};
    if (this.formData.name.trim().length < 2) {
      errs['name'] = 'Please enter your name.';
    }
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(this.formData.email)) {
      errs['email'] = 'Please enter a valid email address.';
    }
    if (this.formData.subject.trim().length < 3) {
      errs['subject'] = 'Please add a subject.';
    }
    if (this.formData.message.trim().length < 10) {
      errs['message'] = 'Message should be at least 10 characters.';
    }
    return errs;
  }

  onSubmit(): void {
    this.errors = this.validate();
    this.statusMessage = null;

    if (Object.keys(this.errors).length === 0) {
      const body = `${this.formData.message}\n\n— ${this.formData.name} (${this.formData.email})`;
      window.location.href = `mailto:${this.socialLinks.email}?subject=${encodeURIComponent(
        this.formData.subject
      )}&body=${encodeURIComponent(body)}`;

      this.statusMessage = {
        kind: 'ok',
        text: 'Your email application has been opened with your message ready to send.'
      };
    }
  }
}
