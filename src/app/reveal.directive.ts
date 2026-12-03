import { Directive, ElementRef, OnDestroy, OnInit, inject } from '@angular/core';

/** Hace aparecer suavemente un elemento cuando entra en pantalla. */
@Directive({ selector: '[reveal]' })
export class RevealDirective implements OnInit, OnDestroy {
  private el = inject(ElementRef<HTMLElement>);
  private observer?: IntersectionObserver;

  ngOnInit(): void {
    const node = this.el.nativeElement as HTMLElement;
    node.classList.add('reveal');
    if (typeof IntersectionObserver === 'undefined') {
      node.classList.add('visible');
      return;
    }
    this.observer = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) {
            node.classList.add('visible');
            this.observer?.disconnect();
          }
        }
      },
      { threshold: 0.12 }
    );
    this.observer.observe(node);
  }

  ngOnDestroy(): void {
    this.observer?.disconnect();
  }
}
