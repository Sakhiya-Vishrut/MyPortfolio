import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-star-sticker',
  standalone: true,
  template: `
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      [attr.width]="size"
      [attr.height]="size"
      class="star-sticker pointer-events-none absolute"
      [style.top]="top"
      [style.left]="left"
      [style.transform]="'rotate(' + rotate + 'deg)'"
    >
      <path
        [attr.fill]="color"
        d="M12 1l2.9 7.1L22 9l-5.5 4.8L18.2 21 12 17l-6.2 4 1.7-7.2L2 9l7.1-.9z"
      />
    </svg>
  `
})
export class StarStickerComponent {
  @Input({ required: true }) top!: string;
  @Input({ required: true }) left!: string;
  @Input({ required: true }) size!: number;
  @Input() rotate: number = 0;
  @Input() color: string = 'oklch(0.99 0.01 70)';
}
