
import { Service, signal } from '@angular/core';
import { Language, translations } from '../../../public/i18n/translations';

@Service()
export class LanguageService {
  readonly language = signal<Language>('en');

  constructor() {
    const savedLanguage = localStorage.getItem('language');

    const supportedLanguages: Language[] = ['en', 'hi', 'te'];

    const initialLanguage = supportedLanguages.includes(
      savedLanguage as Language
    )
      ? (savedLanguage as Language)
      : 'en';

    this.setLanguage(initialLanguage);
  }

  setLanguage(language: Language): void {
    this.language.set(language);
    localStorage.setItem('language', language);
  }

  translate(key: keyof typeof translations.en): string {
    return translations[this.language()][key];
  }
}
