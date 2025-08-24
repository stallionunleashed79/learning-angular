import { Directive, ElementRef } from '@angular/core';

@Directive({
  selector: '[appCopyright]'
})
export class Copyright {

  constructor(e1: ElementRef) { 
    const currentYear = new Date().getFullYear();
    const target1: HTMLElement = e1.nativeElement;
    target1.classList.add('copyright');
    target1.textContent = `Copyright @${currentYear} all rights reserved`;
  }

}
