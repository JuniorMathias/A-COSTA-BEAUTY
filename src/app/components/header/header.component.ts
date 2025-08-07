import { Component } from '@angular/core';
import { TranslateService } from '@ngx-translate/core';

@Component({
  selector: 'app-header',
  templateUrl: './header.component.html',
  styleUrls: ['./header.component.scss']
})
export class HeaderComponent {
  constructor(private translate: TranslateService) {}

  languages = [
    { name: 'English', code: 'en', flag: 'assets/flags/uk-flag.png' },
    { name: 'Português', code: 'pt', flag: 'assets/flags/brazilian-flag.png' },
    { name: 'Svenska', code: 'sv', flag: 'assets/flags/sweden-flag.png' },
    { name: 'Español', code: 'es', flag: 'assets/flags/spanish-flag.png' },
    { name: 'Français', code: 'fr', flag: 'assets/flags/french-flag.png' },
    { name: 'Italiano', code: 'it', flag: 'assets/flags/italian-flag.png' }
  ];

  selectedLanguage = this.languages[0];

  dropdownOpen = false;

  toggleDropdown() {
    this.dropdownOpen = !this.dropdownOpen;
  }

  changeLanguage(lang: any) {
    this.selectedLanguage = lang;
    this.dropdownOpen = false;

    this.translate.use(lang.code);
  }

  scrollToSection(id: string) {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  }
  mobileMenuOpen = false;

toggleMobileMenu() {
  this.mobileMenuOpen = !this.mobileMenuOpen;
}

closeMobileMenu() {
  this.mobileMenuOpen = false;
}


}
