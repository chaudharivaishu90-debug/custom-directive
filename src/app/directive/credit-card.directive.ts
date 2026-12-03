import { Directive, ElementRef, HostListener } from '@angular/core';

@Directive({
  selector: '[appCreditCard]'
})
export class CreditCardDirective {

  constructor(private el: ElementRef) {}

  @HostListener('input')
  onInput() {

    let value = this.el.nativeElement.value;

    // Remove alphabets and special characters
    value = value.replace(/\D/g, '');

    // Maximum 16 digits
    value = value.substring(0, 16);

    // Format into groups of 4 digits
    value = value.match(/.{1,4}/g)?.join(' ') || '';

    // Update input value
    this.el.nativeElement.value = value;
  }
}