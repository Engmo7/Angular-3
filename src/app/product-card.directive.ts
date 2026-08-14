import { Directive, ElementRef, HostListener, OnChanges, Input, Renderer2 } from '@angular/core';

@Directive({
  selector: '[appProductCard]'
})
export class ProductCardDirective implements OnChanges{
  @Input() appProductCard: any;

  constructor(private el: ElementRef, private renderer: Renderer2) {
    this.setDefaultStyle();
  }
 
  setDefaultStyle() {
    this.renderer.setStyle(this.el.nativeElement, 'border-radius', '12px');
    this.renderer.setStyle(this.el.nativeElement, 'box-shadow', '0 2px 8px rgba(0,0,0,0.2)');
    this.renderer.setStyle(this.el.nativeElement, 'transition', 'box-shadow 0.3s ease');
  }
 
  @HostListener('mouseenter') onMouseEnter() {
    this.renderer.setStyle(this.el.nativeElement, 'box-shadow', '0 8px 20px rgba(0,0,0,0.5)');
  }
 
  @HostListener('mouseleave') onMouseLeave() {
    this.renderer.setStyle(this.el.nativeElement, 'box-shadow', '0 2px 8px rgba(0,0,0,0.2)');
  }
 
  ngOnChanges() {
    console.log('Product card data changed:', this.appProductCard);
  }
}
