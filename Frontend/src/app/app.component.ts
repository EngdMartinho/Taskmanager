import { Component } from '@angular/core';
import { RouterOutlet, RouterLink, RouterLinkActive } from '@angular/router';
import { ThemeService } from './theme.service';
import { LanguageService, Language } from './language.service';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, RouterLink, RouterLinkActive],
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent {
  title = 'task-manager-frontend';

  constructor(
    public themeService: ThemeService,
    public languageService: LanguageService
  ) { }

  toggleTheme(): void {
    this.themeService.toggleTheme();
  }

  setLanguage(language: Language): void {
    this.languageService.setLanguage(language);
  }

  openDocumentation(): void {
    window.open('/assets/docs.html', '_blank', 'noopener,noreferrer');
  }
}