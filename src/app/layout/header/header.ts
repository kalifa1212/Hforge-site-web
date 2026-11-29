import { Component, signal } from '@angular/core';
import { ScrollToDirective } from '../../shared/directives/scroll-to.directive';

@Component({
  selector: 'app-header',
  imports: [ScrollToDirective],
  templateUrl: './header.html',
  styleUrl: './header.css',
  host: { '(window:scroll)': 'onScroll()' },
})
export class Header {
  readonly nav = [
    { id: 'services', label: 'Services' },
    { id: 'hackathon', label: 'Hackathon' },
    { id: 'about', label: 'À propos' },
    { id: 'contact', label: 'Contact' },
  ];

  readonly menuOpen = signal(false);
  readonly scrolled = signal(false);

  onScroll(): void {
    this.scrolled.set(window.scrollY > 20);
  }

  closeMenu(): void {
    this.menuOpen.set(false);
  }
}
