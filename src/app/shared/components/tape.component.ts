import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-tape',
  standalone: true,
  template: `
    <span
      class="tape"
      aria-hidden="true"
      [style.top]="top"
      [style.left]="left"
      [style.transform]="'rotate(' + rotate + 'deg)'"
    ></span>
  `
})
export class TapeComponent {
  @Input() top: string = '-14px';
  @Input() left: string = 'calc(50% - 45px)';
  @Input() rotate: number = 0;
}
