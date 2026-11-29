import { Component } from '@angular/core';
import { RevealDirective } from '../../shared/directives/reveal.directive';
import { ServiceCard } from '../../shared/service-card/service-card';
import { DEV_SERVICES, NETWORK_SERVICES } from '../../site-data';

@Component({
  selector: 'app-services',
  imports: [RevealDirective, ServiceCard],
  templateUrl: './services.html',
  styleUrl: './services.css',
})
export class Services {
  readonly devServices = DEV_SERVICES;
  readonly networkServices = NETWORK_SERVICES;
}
