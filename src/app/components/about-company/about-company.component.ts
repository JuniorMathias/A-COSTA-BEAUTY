import { Component } from '@angular/core';
import { ServiceJson } from 'src/app/domain/services';
import { aboutCompanySchema } from 'src/app/schemas/about-company-schema';
import { TextUtilsService } from 'src/app/shared/text-utils.service';

@Component({
  selector: 'app-about-company',
  templateUrl: './about-company.component.html',
  styleUrls: ['./about-company.component.scss']
})
export class AboutCompanyComponent {

  constructor(private textUtilsService: TextUtilsService) {}
  
  aboutCompany = aboutCompanySchema;

  getParagraphs(about: ServiceJson): string[] {
    return this.textUtilsService.getSubText(about);
  }
}
