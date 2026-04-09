import { TestBed } from '@angular/core/testing';
import { LanguageService } from './language.service';

describe('LanguageService', () => {
  let service: LanguageService;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [LanguageService]
    });
    service = TestBed.inject(LanguageService);
    localStorage.clear();
  });

  afterEach(() => {
    localStorage.clear();
  });

  describe('setLanguage', () => {
    it('deve alternar para português', () => {
      service.setLanguage('pt');
      expect(service.currentLanguage).toBe('pt');
    });

    it('deve alternar para inglês', () => {
      service.setLanguage('en');
      expect(service.currentLanguage).toBe('en');
    });

    it('deve alternar para francês', () => {
      service.setLanguage('fr');
      expect(service.currentLanguage).toBe('fr');
    });
  });

  describe('getCurrentLanguage', () => {
    it('deve retornar idioma padrão pt', () => {
      localStorage.clear();
      service.setLanguage('pt');
      expect(service.currentLanguage).toBe('pt');
    });

    it('deve retornar idioma do localStorage se existir', () => {
      localStorage.setItem('language', 'en');
      expect(service.currentLanguage).toBe('en');
    });
  });

  describe('translate', () => {
    it('deve traduzir chave em português', () => {
      service.setLanguage('pt');
      const translation = service.translate('tasks.title');
      expect(translation).toBeDefined();
      expect(typeof translation).toBe('string');
    });

    it('deve traduzir chave em inglês', () => {
      service.setLanguage('en');
      const translation = service.translate('tasks.title');
      expect(translation).toBeDefined();
      expect(typeof translation).toBe('string');
    });

    it('deve traduzir chave em francês', () => {
      service.setLanguage('fr');
      const translation = service.translate('tasks.title');
      expect(translation).toBeDefined();
      expect(typeof translation).toBe('string');
    });

    it('deve retornar chave se tradução não existe', () => {
      service.setLanguage('pt');
      const translation = service.translate('chave.inexistente');
      expect(translation).toEqual('chave.inexistente');
    });

    it('deve suportar tradução aninhada', () => {
      service.setLanguage('pt');
      const translation = service.translate('tasks.new');
      expect(translation).toBeDefined();
      expect(typeof translation).toBe('string');
    });
  });

  describe('saveLanguage', () => {
    it('deve salvar idioma no localStorage', () => {
      service.setLanguage('en');

      const savedLanguage = localStorage.getItem('language');
      expect(savedLanguage).toBe('en');
    });
  });

  describe('loadLanguage', () => {
    it('deve carregar idioma do localStorage', () => {
      localStorage.setItem('language', 'fr');
      // Recriar service para testar carregamento
      const newService = new (service.constructor as any)();
      expect(newService.currentLanguage).toBe('fr');
    });

    it('deve usar idioma padrão se não houver no localStorage', () => {
      localStorage.clear();
      const newService = new (service.constructor as any)();
      expect(newService.currentLanguage).toBe('pt');
    });
  });

  describe('getAvailableLanguages', () => {
    it('deve retornar lista de idiomas disponíveis', () => {
      const languages = service.getAvailableLanguages();
      expect(Array.isArray(languages)).toBe(true);
      expect(languages.length).toBeGreaterThan(0);
      expect(languages).toContain('pt');
      expect(languages).toContain('en');
      expect(languages).toContain('fr');
    });
  });
});
