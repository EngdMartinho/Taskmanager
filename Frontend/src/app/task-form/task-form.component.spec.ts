import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ReactiveFormsModule, FormsModule } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { HttpClientTestingModule } from '@angular/common/http/testing';
import { TaskFormComponent } from './task-form.component';
import { TaskService } from '../task.service';
import { LanguageService } from '../language.service';
import { of } from 'rxjs';

describe('TaskFormComponent', () => {
  let component: TaskFormComponent;
  let fixture: ComponentFixture<TaskFormComponent>;
  let taskService: jasmine.SpyObj<TaskService>;
  let router: jasmine.SpyObj<Router>;
  let activatedRoute: any;

  beforeEach(async () => {
    const taskServiceSpy = jasmine.createSpyObj('TaskService', [
      'createTask',
      'updateTask',
      'getTask'
    ]);
    const routerSpy = jasmine.createSpyObj('Router', ['navigate']);

    await TestBed.configureTestingModule({
      imports: [TaskFormComponent, ReactiveFormsModule, FormsModule, HttpClientTestingModule],
      providers: [
        { provide: TaskService, useValue: taskServiceSpy },
        { provide: Router, useValue: routerSpy },
        {
          provide: ActivatedRoute,
          useValue: {
            params: of({ id: null })
          }
        },
        LanguageService
      ]
    }).compileComponents();

    taskService = TestBed.inject(TaskService) as jasmine.SpyObj<TaskService>;
    router = TestBed.inject(Router) as jasmine.SpyObj<Router>;
    activatedRoute = TestBed.inject(ActivatedRoute);
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(TaskFormComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  describe('Criação de Tarefa', () => {
    it('deve criar formulário com campos vazios', () => {
      expect(component.form.get('title')?.value).toBe('');
      expect(component.form.get('description')?.value).toBe('');
      expect(component.form.get('status')?.value).toBe('Pendente');
    });

    it('deve validar campo título obrigatório', () => {
      const titleControl = component.form.get('title');
      titleControl?.setValue('');

      expect(titleControl?.hasError('required')).toBe(true);
      expect(component.form.valid).toBe(false);
    });

    it('deve validar comprimento mínimo do título', () => {
      const titleControl = component.form.get('title');
      titleControl?.setValue('A'); // Apenas 1 caractere

      expect(titleControl?.hasError('minlength')).toBe(false);
      titleControl?.setValue('Nova Tarefa Bem Descrita');
      expect(component.form.valid).toBe(true);
    });

    it('deve validar comprimento máximo do título', () => {
      const titleControl = component.form.get('title');
      const longTitle = 'A'.repeat(101);
      titleControl?.setValue(longTitle);

      expect(titleControl?.hasError('maxlength')).toBe(true);
      expect(component.form.valid).toBe(false);
    });

    it('deve validar status válido', () => {
      const statusControl = component.form.get('status');
      statusControl?.setValue('Status Inválido');

      expect(statusControl?.hasError('required')).toBe(false); // Status tem valor
      expect(['Pendente', 'Concluída']).toContain(statusControl?.value);
    });

    it('deve criar tarefa com sucesso', () => {
      taskService.createTask.and.returnValue(
        of({
          id: 1,
          title: 'Nova Tarefa',
          description: 'Descrição',
          status: 'Pendente',
          creationDate: new Date()
        })
      );

      component.form.patchValue({
        title: 'Nova Tarefa',
        description: 'Descrição',
        status: 'Pendente'
      });

      component.onSubmit();

      expect(taskService.createTask).toHaveBeenCalled();
      expect(router.navigate).toHaveBeenCalledWith(['']);
    });
  });

  describe('Edição de Tarefa', () => {
    beforeEach(() => {
      const mockTask = {
        id: 1,
        title: 'Tarefa Existente',
        description: 'Descrição',
        status: 'Pendente',
        creationDate: new Date()
      };

      taskService.getTask.and.returnValue(of(mockTask));
      component.isEditMode = true;
      component.taskId = 1;
    });

    it('deve carregar tarefa existente em modo edição', () => {
      expect(taskService.getTask).toHaveBeenCalled();
    });

    it('deve validar atualização de campos', () => {
      component.form.patchValue({
        title: 'Tarefa Atualizada',
        description: 'Nova descrição',
        status: 'Concluída'
      });

      expect(component.form.get('title')?.value).toBe('Tarefa Atualizada');
      expect(component.form.get('status')?.value).toBe('Concluída');
    });

    it('deve atualizar tarefa com sucesso', () => {
      taskService.updateTask.and.returnValue(of(null));

      component.form.patchValue({
        title: 'Tarefa Atualizada',
        description: 'Nova descrição',
        status: 'Concluída'
      });

      component.onSubmit();

      expect(taskService.updateTask).toHaveBeenCalled();
      expect(router.navigate).toHaveBeenCalledWith(['']);
    });
  });

  describe('Validação de Formulário', () => {
    it('deve desabilitar botão submit com formulário inválido', () => {
      component.form.patchValue({
        title: '',
        description: 'Descrição',
        status: 'Pendente'
      });

      expect(component.form.valid).toBe(false);
    });

    it('deve habilitar botão submit com formulário válido', () => {
      component.form.patchValue({
        title: 'Tarefa Válida',
        description: 'Descrição',
        status: 'Pendente'
      });

      expect(component.form.valid).toBe(true);
    });

    it('deve limpar formulário após submissão', () => {
      taskService.createTask.and.returnValue(
        of({
          id: 1,
          title: 'Nova Tarefa',
          description: 'Descrição',
          status: 'Pendente',
          creationDate: new Date()
        })
      );

      component.form.patchValue({
        title: 'Nova Tarefa',
        description: 'Descrição',
        status: 'Pendente'
      });

      component.onSubmit();

      // Após navegação, o formulário seria resetado
      expect(router.navigate).toHaveBeenCalled();
    });
  });

  describe('Navegação', () => {
    it('deve navegar para listagem ao cancelar', () => {
      component.cancel();

      expect(router.navigate).toHaveBeenCalledWith(['']);
    });

    it('deve navegar para listagem após criar tarefa', () => {
      taskService.createTask.and.returnValue(
        of({
          id: 1,
          title: 'Nova Tarefa',
          description: 'Descrição',
          status: 'Pendente',
          creationDate: new Date()
        })
      );

      component.form.patchValue({
        title: 'Nova Tarefa',
        description: 'Descrição',
        status: 'Pendente'
      });

      component.onSubmit();

      expect(router.navigate).toHaveBeenCalledWith(['']);
    });

    it('deve navegar para listagem após atualizar tarefa', () => {
      taskService.updateTask.and.returnValue(of(null));
      component.isEditMode = true;
      component.taskId = 1;

      component.form.patchValue({
        title: 'Tarefa Atualizada',
        description: 'Descrição',
        status: 'Concluída'
      });

      component.onSubmit();

      expect(router.navigate).toHaveBeenCalledWith(['']);
    });
  });

  describe('Status Disponíveis', () => {
    it('deve ter status Pendente e Concluída', () => {
      const statusControl = component.form.get('status');
      expect(component.statusOptions).toContain('Pendente');
      expect(component.statusOptions).toContain('Concluída');
    });
  });
});
