import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-tape',
  standalone: true,
  template: `<!-- Clean modern tech card - scrapbook tape removed -->`
})
export class TapeComponent {
  @Input() top: string = '-14px';
  @Input() left: string = 'calc(50% - 45px)';
  @Input() rotate: number = 0;
}
