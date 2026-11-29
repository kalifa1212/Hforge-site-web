import { Component } from '@angular/core';
import { ScrollToDirective } from '../../shared/directives/scroll-to.directive';
import { SITE, STACK } from '../../site-data';

@Component({
  selector: 'app-hero',
  imports: [ScrollToDirective],
  templateUrl: './hero.html',
  styleUrl: './hero.css',
})
export class Hero {
  readonly site = SITE;
  readonly stack = STACK;
}
