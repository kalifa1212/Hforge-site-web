import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RevealDirective } from '../../shared/directives/reveal.directive';
import { SITE } from '../../site-data';

@Component({
  selector: 'app-contact',
  imports: [FormsModule, RevealDirective],
  templateUrl: './contact.html',
  styleUrl: './contact.css',
})
export class Contact {
  readonly site = SITE;
  form = { name: '', email: '', subject: '', message: '' };

  // Pas de backend : le formulaire ouvre le client mail de l'utilisateur.
  send(): void {
    const body = `Nom : ${this.form.name}\nEmail : ${this.form.email}\n\n${this.form.message}`;
    const url = `mailto:${SITE.contact.email}?subject=${encodeURIComponent(
      this.form.subject || 'Contact depuis le site HForge',
    )}&body=${encodeURIComponent(body)}`;
    window.location.href = url;
  }
}
