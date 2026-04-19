import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'lowercase',
})
export class LowercasePipe implements PipeTransform {
  transform(original: string): unknown {
    return 'Hello, ' + original.toLowerCase();
  }
}
