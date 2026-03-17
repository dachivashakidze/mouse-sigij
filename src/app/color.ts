import { Directive, ElementRef, HostListener, Renderer2 } from '@angular/core';

@Directive({
  selector: '[appColor]',
  standalone: true
})
export class Color {
  constructor(
    private el: ElementRef,
    private renderer: Renderer2
  ) {
    this.renderer.setStyle(this.el.nativeElement, 'color', 'blue');
  }

  @HostListener('click')
  onClick() {
    this.renderer.setStyle(this.el.nativeElement, 'backgroundColor', 'gray');
    this.renderer.setStyle(this.el.nativeElement, 'fontSize', '32px');
  }

  @HostListener('mouseleave')
  onMouseLeave() {
    window.alert('Mouse left the text');
  }
}