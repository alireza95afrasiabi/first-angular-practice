import { Directive } from '@angular/core';

@Directive({
  standalone: true,
  selector: '[ngClickDir]',
  host: {
    '(click)': 'onClick($event)',
  },
})
export class ButtonDirectives {
  onClick(event: any) {
    console.log('hi form directives');
    let x = event
  }
}
