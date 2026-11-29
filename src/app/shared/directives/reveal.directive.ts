import { Directive, ElementRef, OnDestroy, afterNextRender, inject } from '@angular/core';

/** Fait apparaître l'élément quand il entre dans l'écran. */
@Directive({
  selector: '[appReveal]',
  host: { class: 'reveal' },
})
export class RevealDirective implements OnDestroy {
  private readonly element = inject<ElementRef<HTMLElement>>(ElementRef).nativeElement;
  private observer?: IntersectionObserver;

  constructor() {
    afterNextRender(() => {
      this.observer = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) {
            this.element.classList.add('visible');
            this.observer?.disconnect();
          }
        },
        { threshold: 0.12 },
      );
      this.observer.observe(this.element);
    });
  }

  ngOnDestroy(): void {
    this.observer?.disconnect();
  }
}
