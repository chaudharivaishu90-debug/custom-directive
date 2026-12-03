import { Directive, ElementRef, HostListener } from '@angular/core';

@Directive({
  selector: '[appCreditCard]'
})
export class CreditCardDirective {

  constructor(private el: ElementRef) {}

  @HostListener('input')
  onInput() {

    let value = this.el.nativeElement.value;

    value = value.replace(/\D/g, '');

    value = value.substring(0, 16);

    value = value.match(/.{1,4}/g)?.join(' ') || '';

    this.el.nativeElement.value = value;
  }
}