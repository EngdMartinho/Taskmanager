import { TestBed } from '@angular/core/testing';
import { ThemeService } from './theme.service';

describe('ThemeService', () => {
  let service: ThemeService;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [ThemeService]
    });
    service = TestBed.inject(ThemeService);
    localStorage.clear();
  });

  afterEach(() => {
    localStorage.clear();
  });

  describe('toggleTheme', () => {
    it('deve alternar tema de claro para escuro', () => {
      // Começa em light
      expect(service.isDarkMode()).toBe(false);

      service.toggleTheme();
      expect(service.isDarkMode()).toBe(true);

      service.toggleTheme();
      expect(service.isDarkMode()).toBe(false);
    });

    it('deve aplicar classe dark-theme ao body', () => {
      service.toggleTheme();
      expect(document.body.classList.contains('dark-theme')).toBe(true);

      service.toggleTheme();
      expect(document.body.classList.contains('dark-theme')).toBe(false);
    });
  });

  describe('setTheme', () => {
    it('deve definir tema claro', () => {
      service.setTheme('light');
      expect(service.isDarkMode()).toBe(false);
      expect(document.body.classList.contains('dark-theme')).toBe(false);
    });

    it('deve definir tema escuro', () => {
      service.setTheme('dark');
      expect(service.isDarkMode()).toBe(true);
      expect(document.body.classList.contains('dark-theme')).toBe(true);
    });
  });

  describe('loadTheme', () => {
    it('deve carregar tema do localStorage', () => {
      localStorage.setItem('theme', 'dark');
      service.loadTheme();

      expect(service.isDarkMode()).toBe(true);
    });

    it('deve usar tema padrão se não houver no localStorage', () => {
      localStorage.clear();
      service.loadTheme();

      expect(service.isDarkMode()).toBe(false);
    });
  });

  describe('saveTheme', () => {
    it('deve salvar tema no localStorage', () => {
      service.setTheme('dark');
      service.saveTheme();

      const savedTheme = localStorage.getItem('theme');
      expect(savedTheme).toBe('dark');
    });
  });

  describe('isDarkMode', () => {
    it('deve retornar false para light mode', () => {
      service.setTheme('light');
      expect(service.isDarkMode()).toBe(false);
    });

    it('deve retornar true para dark mode', () => {
      service.setTheme('dark');
      expect(service.isDarkMode()).toBe(true);
    });
  });
});
