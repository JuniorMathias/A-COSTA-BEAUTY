import { Injectable } from '@angular/core';
import { ServiceJson } from 'src/app/domain/services';

@Injectable({
  providedIn: 'root'
})
export class TextUtilsService {

  getSubText(about: ServiceJson): string[] {
    if (!about.textSub) {
      return [];
    }
    
    if (Array.isArray(about.textSub)) {
      return about.textSub;
    }
  
    return about.textSub
      .split('.')
      .map((p: string) => p.trim())
      .filter((p: string) => p.length > 0)
      .map((p: string) => p + '.');
  }
}
