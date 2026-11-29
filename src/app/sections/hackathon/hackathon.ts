import { Component } from '@angular/core';
import { RevealDirective } from '../../shared/directives/reveal.directive';
import { ScrollToDirective } from '../../shared/directives/scroll-to.directive';

@Component({
  selector: 'app-hackathon',
  imports: [RevealDirective, ScrollToDirective],
  templateUrl: './hackathon.html',
  styleUrl: './hackathon.css',
})
export class Hackathon {}
