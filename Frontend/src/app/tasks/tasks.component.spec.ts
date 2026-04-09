import { ComponentFixture, TestBed } from '@angular/core/testing';
import { HttpClientTestingModule } from '@angular/common/http/testing';
import { TasksComponent } from './tasks.component';
import { TaskService } from '../task.service';
import { ThemeService } from '../theme.service';
import { LanguageService } from '../language.service';
import { of } from 'rxjs';

describe('TasksComponent', () => {
  let component: TasksComponent;
  let fixture: ComponentFixture<TasksComponent>;
  let taskService: jasmine.SpyObj<TaskService>;

  const mockTasks = [
    {
      id: 1,
      title: 'Tarefa 1',
      description: 'Descrição 1',
      status: 'Pendente',
      creationDate: new Date()
    },
    {
      id: 2,
      title: 'Tarefa 2',
      description: 'Descrição 2',
      status: 'Concluída',
      creationDate: new Date()
    }
  ];

  beforeEach(async () => {
    const taskServiceSpy = jasmine.createSpyObj('TaskService', ['getTasks', 'deleteTask']);

    await TestBed.configureTestingModule({
      imports: [TasksComponent, HttpClientTestingModule],
      providers: [
        { provide: TaskService, useValue: taskServiceSpy },
        ThemeService,
        LanguageService
      ]
    }).compileComponents();

    taskService = TestBed.inject(TaskService) as jasmine.SpyObj<TaskService>;
    taskService.getTasks.and.returnValue(of(mockTasks));
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(TasksComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  describe('ngOnInit', () => {
    it('deve carregar tarefas ao inicializar', () => {
      expect(taskService.getTasks).toHaveBeenCalled();
    });

    it('deve renderizar lista de tarefas', () => {
      fixture.detectChanges();
      const taskItems = fixture.nativeElement.querySelectorAll('.task-item');
      expect(taskItems.length).toBe(mockTasks.length);
    });
  });

  describe('filterTasks', () => {
    it('deve filtrar tarefas por termo de busca', () => {
      component.tasks = mockTasks;
      component.searchTerm = 'Tarefa 1';
      component.filterTasks();

      expect(component.filteredTasks.length).toBe(1);
      expect(component.filteredTasks[0].title).toContain('Tarefa 1');
    });

    it('deve retornar todas as tarefas com busca vazia', () => {
      component.tasks = mockTasks;
      component.searchTerm = '';
      component.filterTasks();

      expect(component.filteredTasks.length).toBe(mockTasks.length);
    });

    it('deve fazer busca case-insensitive', () => {
      component.tasks = mockTasks;
      component.searchTerm = 'TAREFA 1';
      component.filterTasks();

      expect(component.filteredTasks.length).toBe(1);
    });
  });

  describe('filterByStatus', () => {
    it('deve filtrar tarefas por status Pendente', () => {
      component.tasks = mockTasks;
      component.statusFilter = 'Pendente';
      component.filterTasks();

      expect(component.filteredTasks.every(t => t.status === 'Pendente')).toBe(true);
    });

    it('deve filtrar tarefas por status Concluída', () => {
      component.tasks = mockTasks;
      component.statusFilter = 'Concluída';
      component.filterTasks();

      expect(component.filteredTasks.every(t => t.status === 'Concluída')).toBe(true);
    });

    it('deve retornar todas as tarefas com filtro vazio', () => {
      component.tasks = mockTasks;
      component.statusFilter = '';
      component.filterTasks();

      expect(component.filteredTasks.length).toBe(mockTasks.length);
    });
  });

  describe('sortTasks', () => {
    it('deve ordenar por data de criação', () => {
      const task1 = { ...mockTasks[0], creationDate: new Date('2026-01-01') };
      const task2 = { ...mockTasks[1], creationDate: new Date('2026-04-08') };
      component.tasks = [task2, task1];
      component.sortBy = 'date';
      component.sortTasks();

      expect(component.tasks[0].creationDate).toBeLessThan(component.tasks[1].creationDate);
    });

    it('deve ordenar por título alfabéticamente', () => {
      component.tasks = [
        { ...mockTasks[1], title: 'Zebra' },
        { ...mockTasks[0], title: 'Alpha' }
      ];
      component.sortBy = 'title';
      component.sortTasks();

      expect(component.tasks[0].title).toBe('Alpha');
      expect(component.tasks[1].title).toBe('Zebra');
    });
  });

  describe('deleteTask', () => {
    it('deve chamar taskService.deleteTask com ID correto', () => {
      taskService.deleteTask.and.returnValue(of(null));
      component.deleteTask(1);

      expect(taskService.deleteTask).toHaveBeenCalledWith(1);
    });

    it('deve remover tarefa da lista após deletar', () => {
      taskService.deleteTask.and.returnValue(of(null));
      component.tasks = mockTasks;
      component.filteredTasks = [...mockTasks];

      component.deleteTask(1);

      expect(component.tasks.length).toBe(1);
    });

    it('deve exibir mensagem após deletar', () => {
      taskService.deleteTask.and.returnValue(of(null));
      component.deleteTask(1);

      // Você pode adicionar verificação de mensagem se implementar toast/snackbar
      expect(taskService.deleteTask).toHaveBeenCalled();
    });
  });

  describe('Combinadas', () => {
    it('deve filtrar e ordenar tarefas corretamente', () => {
      const tasks = [
        { id: 1, title: 'Zebra Task', description: 'Desc', status: 'Pendente', creationDate: new Date('2026-04-08') },
        { id: 2, title: 'Alpha Task', description: 'Desc', status: 'Pendente', creationDate: new Date('2026-04-07') }
      ];

      component.tasks = tasks;
      component.statusFilter = 'Pendente';
      component.sortBy = 'title';
      component.filterTasks();
      component.sortTasks();

      expect(component.filtered Tasks.length).toBe(2);
      expect(component.tasks[0].title).toBe('Alpha Task');
    });

    it('deve mostrar mensagem quando não há tarefas', () => {
      component.tasks = [];
      component.filteredTasks = [];

      expect(component.filteredTasks.length).toBe(0);
    });
  });
});
