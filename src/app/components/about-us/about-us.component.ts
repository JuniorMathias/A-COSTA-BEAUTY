import { Component } from '@angular/core';
import { ServiceJson } from 'src/app/domain/services';
import { aboutUsSchema } from 'src/app/schemas/about-us-schema';
import { TextUtilsService } from 'src/app/shared/text-utils.service';

@Component({
  selector: 'app-about-us',
  templateUrl: './about-us.component.html',
  styleUrls: ['./about-us.component.scss']
})
export class AboutUsComponent {
  constructor(private textUtilsService: TextUtilsService) {}
  
  aboutUs = aboutUsSchema;

  getParagraphs(about: ServiceJson): string[] {
    return this.textUtilsService.getSubText(about);
  }
}
