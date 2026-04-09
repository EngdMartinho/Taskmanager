import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

export type Language = 'pt' | 'en' | 'fr';

@Injectable({
  providedIn: 'root'
})
export class LanguageService {
  private currentLanguageSubject = new BehaviorSubject<Language>('pt');
  public currentLanguage$ = this.currentLanguageSubject.asObservable();

  private translations = {
    pt: {
      // App
      'app.title': 'Gerenciador de Tarefas',
      'menu.title': 'Menu',
      'menu.tasks': 'Lista de Tarefas',
      'menu.documentation': 'Documentação',

      // Tasks
      'tasks.title': 'Lista de Tarefas',
      'tasks.new': 'Nova Tarefa',
      'tasks.search': 'Buscar',
      'tasks.search.placeholder': 'Buscar por título ou descrição',
      'tasks.filter.status': 'Filtrar por Status',
      'tasks.filter.all': 'Todos',
      'tasks.filter.pending': 'Pendente',
      'tasks.filter.completed': 'Concluída',
      'tasks.sort': 'Ordenar por',
      'tasks.sort.date': 'Data de Criação',
      'tasks.sort.title': 'Título',
      'tasks.no.tasks': 'Nenhuma tarefa encontrada.',
      'tasks.edit': 'Editar',
      'tasks.delete': 'Excluir',
      'tasks.creation.date': 'Data de criação',

      // Task Form
      'task.form.title.new': 'Nova Tarefa',
      'task.form.title.edit': 'Editar Tarefa',
      'task.form.title': 'Título',
      'task.form.description': 'Descrição',
      'task.form.status': 'Status',
      'task.form.save': 'Salvar',
      'task.form.cancel': 'Cancelar',
      'task.form.saving': 'Salvando...',

      // Status
      'status.pending': 'Pendente',
      'status.completed': 'Concluída'
    },
    en: {
      // App
      'app.title': 'Task Manager',
      'menu.title': 'Menu',
      'menu.tasks': 'Task List',
      'menu.documentation': 'Documentation',

      // Tasks
      'tasks.title': 'Task List',
      'tasks.new': 'New Task',
      'tasks.search': 'Search',
      'tasks.search.placeholder': 'Search by title or description',
      'tasks.filter.status': 'Filter by Status',
      'tasks.filter.all': 'All',
      'tasks.filter.pending': 'Pending',
      'tasks.filter.completed': 'Completed',
      'tasks.sort': 'Sort by',
      'tasks.sort.date': 'Creation Date',
      'tasks.sort.title': 'Title',
      'tasks.no.tasks': 'No tasks found.',
      'tasks.edit': 'Edit',
      'tasks.delete': 'Delete',
      'tasks.creation.date': 'Creation date',

      // Task Form
      'task.form.title.new': 'New Task',
      'task.form.title.edit': 'Edit Task',
      'task.form.title': 'Title',
      'task.form.description': 'Description',
      'task.form.status': 'Status',
      'task.form.save': 'Save',
      'task.form.cancel': 'Cancel',
      'task.form.saving': 'Saving...',

      // Status
      'status.pending': 'Pending',
      'status.completed': 'Completed'
    },
    fr: {
      // App
      'app.title': 'Gestionnaire de Tâches',
      'menu.title': 'Menu',
      'menu.tasks': 'Liste des Tâches',
      'menu.documentation': 'Documentation',

      // Tasks
      'tasks.title': 'Liste des Tâches',
      'tasks.new': 'Nouvelle Tâche',
      'tasks.search': 'Rechercher',
      'tasks.search.placeholder': 'Rechercher par titre ou description',
      'tasks.filter.status': 'Filtrer par Statut',
      'tasks.filter.all': 'Tous',
      'tasks.filter.pending': 'En Attente',
      'tasks.filter.completed': 'Terminée',
      'tasks.sort': 'Trier par',
      'tasks.sort.date': 'Date de Création',
      'tasks.sort.title': 'Titre',
      'tasks.no.tasks': 'Aucune tâche trouvée.',
      'tasks.edit': 'Modifier',
      'tasks.delete': 'Supprimer',
      'tasks.creation.date': 'Date de création',

      // Task Form
      'task.form.title.new': 'Nouvelle Tâche',
      'task.form.title.edit': 'Modifier la Tâche',
      'task.form.title': 'Titre',
      'task.form.description': 'Description',
      'task.form.status': 'Statut',
      'task.form.save': 'Enregistrer',
      'task.form.cancel': 'Annuler',
      'task.form.saving': 'Enregistrement...',

      // Status
      'status.pending': 'En Attente',
      'status.completed': 'Terminée'
    }
  };

  constructor() {
    const savedLanguage = localStorage.getItem('language') as Language;
    if (savedLanguage && ['pt', 'en', 'fr'].includes(savedLanguage)) {
      this.currentLanguageSubject.next(savedLanguage);
    }
  }

  get currentLanguage(): Language {
    return this.currentLanguageSubject.value;
  }

  setLanguage(language: Language): void {
    this.currentLanguageSubject.next(language);
    localStorage.setItem('language', language);
  }

  translate(key: string): string {
    const language = this.currentLanguage;
    return (this.translations[language] as any)[key] || key;
  }
}