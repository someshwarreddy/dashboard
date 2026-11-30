import { Service, signal } from '@angular/core';

export type Theme = 'light' | 'dark';

@Service()
export class ThemeService {
  readonly theme = signal<Theme>('light');
  constructor() {
    const savedTheme = localStorage.getItem('theme');

    console.log('Saved theme:', savedTheme);

    this.setTheme(savedTheme === 'dark' ? 'dark' : 'light');

    console.log(
      'Applied theme:',
      document.documentElement.getAttribute('data-theme')
    );
  }

  setTheme(theme: Theme): void {
    this.theme.set(theme);

    document.documentElement.setAttribute('data-theme', theme);

    localStorage.setItem('theme', theme);
  }

  toggleTheme(): void {
    this.setTheme(
      this.theme() === 'light' ? 'dark' : 'light'
    );
  }
}