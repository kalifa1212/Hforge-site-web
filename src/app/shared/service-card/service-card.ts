import { Component, input } from '@angular/core';
import { DEV_SERVICES, NETWORK_SERVICES } from '../../site-data';

type Service = (typeof DEV_SERVICES)[number] | (typeof NETWORK_SERVICES)[number];

@Component({
  selector: 'app-service-card',
  templateUrl: './service-card.html',
  styleUrl: './service-card.css',
})
export class ServiceCard {
  readonly service = input.required<Service>();
}
