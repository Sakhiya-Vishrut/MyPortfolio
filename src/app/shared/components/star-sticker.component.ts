import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-star-sticker',
  standalone: true,
  template: `<!-- Clean modern tech design - star stickers removed -->`
})
export class StarStickerComponent {
  @Input({ required: true }) top!: string;
  @Input({ required: true }) left!: string;
  @Input({ required: true }) size!: number;
  @Input() rotate: number = 0;
  @Input() color: string = '#38bdf8';
}
