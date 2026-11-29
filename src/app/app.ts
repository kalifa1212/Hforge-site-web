import { Component } from '@angular/core';
import { Header } from './layout/header/header';
import { Hero } from './sections/hero/hero';
import { Services } from './sections/services/services';
import { Hackathon } from './sections/hackathon/hackathon';
import { About } from './sections/about/about';
import { Contact } from './sections/contact/contact';
import { Footer } from './layout/footer/footer';

@Component({
  selector: 'app-root',
  imports: [Header, Hero, Services, Hackathon, About, Contact, Footer],
  templateUrl: './app.html',
})
export class App {}
