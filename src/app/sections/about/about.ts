import { Component } from '@angular/core';
import { RevealDirective } from '../../shared/directives/reveal.directive';
import { SITE, VALUES } from '../../site-data';

@Component({
  selector: 'app-about',
  imports: [RevealDirective],
  templateUrl: './about.html',
  styleUrl: './about.css',
})
export class About {
  readonly site = SITE;
  readonly values = VALUES;
}
