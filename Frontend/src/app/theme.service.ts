import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class ThemeService {
  private isDarkTheme = false;
  private readonly THEME_KEY = 'app-theme';

  constructor() {
    this.loadTheme();
  }

  toggleTheme(): void {
    this.isDarkTheme = !this.isDarkTheme;
    this.applyTheme();
    this.saveTheme();
  }

  private applyTheme(): void {
    const html = document.documentElement;
    if (this.isDarkTheme) {
      html.setAttribute('data-theme', 'dark');
    } else {
      html.removeAttribute('data-theme');
    }
  }

  private saveTheme(): void {
    localStorage.setItem(this.THEME_KEY, this.isDarkTheme ? 'dark' : 'light');
  }

  private loadTheme(): void {
    const saved = localStorage.getItem(this.THEME_KEY);
    this.isDarkTheme = saved === 'dark';
    this.applyTheme();
  }

  get isDark(): boolean {
    return this.isDarkTheme;
  }
}