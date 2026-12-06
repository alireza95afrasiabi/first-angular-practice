import { Pipe } from '@angular/core';
@Pipe({
  name: 'nationalCodePipe',
  standalone: true,
})
export class NationalCodePipe {
  transform(val: any) {
    val = val.match(/.{1,2}/g)?.join("-")
    return val
  }
}
