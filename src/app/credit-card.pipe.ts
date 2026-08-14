import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'creditCard'
})
export class CreditCardPipe implements PipeTransform {

  transform(value: string): string {
    if (!value) return '';
    const cleaned = value.replace(/\D/g, '');
    return cleaned.match(/.{1,4}/g)?.join('-') || cleaned;
  }

}
