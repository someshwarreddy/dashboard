import { Service, signal } from '@angular/core';

export type Theme = 'light' | 'dark';

@Service()
export class ThemeService {
  readonly theme = signal<Theme>('light');

  constructor() {
    const savedTheme = localStorage.getItem('theme');

    this.setTheme(savedTheme === 'dark' ? 'dark' : 'light');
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