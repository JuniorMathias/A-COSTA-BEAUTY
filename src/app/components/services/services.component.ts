import { Component } from '@angular/core';
import { serviceSchema } from 'src/app/schemas/service-schema';
import { ServiceJson } from 'src/app/domain/services';

@Component({
  selector: 'app-services',
  templateUrl: './services.component.html',
  styleUrls: ['./services.component.scss']
})
export class ServicesComponent {
  services: ServiceJson[] = serviceSchema;

  toggleText(service: ServiceJson) {
    if (service.showText) {
      service.showText = false;
    } else {
      this.services.forEach(s => s.showText = false);
      service.showText = true;
    }
  }
}
