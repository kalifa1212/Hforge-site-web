import { Directive, input } from '@angular/core';

/** Lien qui défile en douceur jusqu'à l'élément portant l'id donné. */
@Directive({
  selector: 'a[appScrollTo]',
  host: {
    '[attr.href]': "'#' + appScrollTo()",
    '(click)': 'scroll($event)',
  },
})
export class ScrollToDirective {
  readonly appScrollTo = input.required<string>();

  scroll(event: Event): void {
    event.preventDefault();
    document.getElementById(this.appScrollTo())?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }
}
