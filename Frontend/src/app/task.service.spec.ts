import { TestBed } from '@angular/core/testing';
import { HttpClientTestingModule, HttpTestingController } from '@angular/common/http/testing';
import { TaskService } from './task.service';

describe('TaskService', () => {
  let service: TaskService;
  let httpMock: HttpTestingController;
  const apiUrl = 'http://localhost:5000/api/tasks';

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [HttpClientTestingModule],
      providers: [TaskService]
    });

    service = TestBed.inject(TaskService);
    httpMock = TestBed.inject(HttpTestingController);
  });

  afterEach(() => {
    httpMock.verify();
  });

  describe('getTasks', () => {
    it('deve listar todas as tarefas', () => {
      const mockTasks = [
        {
          id: 1,
          title: 'Tarefa 1',
          description: 'Descrição 1',
          status: 'Pendente',
          creationDate: new Date().toISOString(),
          completedAt: undefined,
          completedBy: undefined
        },
        {
          id: 2,
          title: 'Tarefa 2',
          description: 'Descrição 2',
          status: 'Concluída',
          creationDate: new Date().toISOString(),
          completedAt: new Date().toISOString(),
          completedBy: 'Usuário Teste'
        }
      ];

      service.getTasks().subscribe(tasks => {
        expect(tasks.length).toBe(2);
        expect(tasks[0].title).toBe('Tarefa 1');
        expect(tasks[0].completedAt).toBeUndefined();
        expect(tasks[1].status).toBe('Concluída');
        expect(tasks[1].completedAt).toBeDefined();
        expect(tasks[1].completedBy).toBe('Usuário Teste');
      });

      const req = httpMock.expectOne(apiUrl);
      expect(req.request.method).toBe('GET');
      req.flush(mockTasks);
    });

    it('deve retornar array vazio quando não há tarefas', () => {
      service.getTasks().subscribe(tasks => {
        expect(tasks.length).toBe(0);
        expect(Array.isArray(tasks)).toBe(true);
      });

      const req = httpMock.expectOne(apiUrl);
      req.flush([]);
    });

    it('deve lidar com erro 500 do servidor', () => {
      service.getTasks().subscribe(
        () => fail('deveria ter falhado com erro 500'),
        (error) => {
          expect(error.status).toBe(500);
        }
      );

      const req = httpMock.expectOne(apiUrl);
      req.flush('Server error', { status: 500, statusText: 'Server Error' });
    });
  });

  describe('getTask', () => {
    it('deve obter tarefa por ID', () => {
      const mockTask = {
        id: 1,
        title: 'Tarefa 1',
        description: 'Descrição',
        status: 'Pendente',
        creationDate: new Date()
      };

      service.getTask(1).subscribe(task => {
        expect(task.id).toBe(1);
        expect(task.title).toBe('Tarefa 1');
      });

      const req = httpMock.expectOne(`${apiUrl}/1`);
      expect(req.request.method).toBe('GET');
      req.flush(mockTask);
    });

    it('deve retornar 404 quando tarefa não existe', () => {
      service.getTask(999).subscribe(
        () => fail('deveria ter retornado 404'),
        (error) => {
          expect(error.status).toBe(404);
        }
      );

      const req = httpMock.expectOne(`${apiUrl}/999`);
      req.flush('Not Found', { status: 404, statusText: 'Not Found' });
    });
  });

  describe('createTask', () => {
    it('deve criar nova tarefa com dados válidos', () => {
      const newTask = {
        title: 'Nova Tarefa',
        description: 'Descrição nova',
        status: 'Pendente'
      };

      const mockResponse = {
        id: 3,
        ...newTask,
        creationDate: new Date()
      };

      service.createTask(newTask).subscribe(response => {
        expect(response.id).toBe(3);
        expect(response.title).toBe('Nova Tarefa');
        expect(response.status).toBe('Pendente');
      });

      const req = httpMock.expectOne(apiUrl);
      expect(req.request.method).toBe('POST');
      expect(req.request.body).toEqual(newTask);
      req.flush(mockResponse);
    });

    it('deve retornar 400 com dados inválidos', () => {
      const invalidTask = {
        title: '', // Vazio
        description: 'Descrição',
        status: 'Pendente'
      };

      service.createTask(invalidTask).subscribe(
        () => fail('deveria ter retornado 400'),
        (error) => {
          expect(error.status).toBe(400);
        }
      );

      const req = httpMock.expectOne(apiUrl);
      req.flush('Bad Request', { status: 400, statusText: 'Bad Request' });
    });
  });

  describe('updateTask', () => {
    it('deve atualizar tarefa existente', () => {
      const updatedTask = {
        id: 1,
        title: 'Tarefa Atualizada',
        description: 'Descrição atualizada',
        status: 'Concluída'
      };

      service.updateTask(1, updatedTask).subscribe(() => {
        expect(updatedTask.title).toBe('Tarefa Atualizada');
      });

      const req = httpMock.expectOne(`${apiUrl}/1`);
      expect(req.request.method).toBe('PUT');
      expect(req.request.body).toEqual(updatedTask);
      req.flush(null);
    });

    it('deve retornar 404 ao atualizar tarefa inexistente', () => {
      const task = { id: 999, title: 'Teste', description: 'Desc', status: 'Pendente' };

      service.updateTask(999, task).subscribe(
        () => fail('deveria ter retornado 404'),
        (error) => {
          expect(error.status).toBe(404);
        }
      );

      const req = httpMock.expectOne(`${apiUrl}/999`);
      req.flush('Not Found', { status: 404, statusText: 'Not Found' });
    });
  });

  describe('deleteTask', () => {
    it('deve deletar tarefa por ID', () => {
      service.deleteTask(1).subscribe(() => {
        expect(true).toBe(true);
      });

      const req = httpMock.expectOne(`${apiUrl}/1`);
      expect(req.request.method).toBe('DELETE');
      req.flush(null);
    });

    it('deve retornar 404 ao deletar tarefa inexistente', () => {
      service.deleteTask(999).subscribe(
        () => fail('deveria ter retornado 404'),
        (error) => {
          expect(error.status).toBe(404);
        }
      );

      const req = httpMock.expectOne(`${apiUrl}/999`);
      req.flush('Not Found', { status: 404, statusText: 'Not Found' });
    });
  });

  describe('completeTask', () => {
    it('deve marcar tarefa como concluída com data e usuário padrão', () => {
      const taskId = 1;
      const mockCompletedTask = {
        id: 1,
        title: 'Tarefa Teste',
        description: 'Descrição teste',
        status: 'completed',
        creationDate: new Date().toISOString(),
        completedAt: new Date().toISOString(),
        completedBy: 'Usuário'
      };

      service.completeTask(taskId).subscribe(task => {
        expect(task.status).toBe('completed');
        expect(task.completedAt).toBeDefined();
        expect(task.completedBy).toBe('Usuário');
      });

      const req = httpMock.expectOne(`${apiUrl}/${taskId}/complete`);
      expect(req.request.method).toBe('PATCH');
      expect(req.request.body).toEqual({
        status: 'completed',
        completedAt: jasmine.any(String),
        completedBy: 'Usuário'
      });
      req.flush(mockCompletedTask);
    });

    it('deve marcar tarefa como concluída com usuário personalizado', () => {
      const taskId = 2;
      const customUser = 'João Silva';
      const mockCompletedTask = {
        id: 2,
        title: 'Tarefa Teste 2',
        description: 'Descrição teste 2',
        status: 'completed',
        creationDate: new Date().toISOString(),
        completedAt: new Date().toISOString(),
        completedBy: customUser
      };

      service.completeTask(taskId, customUser).subscribe(task => {
        expect(task.completedBy).toBe(customUser);
      });

      const req = httpMock.expectOne(`${apiUrl}/${taskId}/complete`);
      expect(req.request.body.completedBy).toBe(customUser);
      req.flush(mockCompletedTask);
    });

    it('deve retornar erro ao tentar completar tarefa inexistente', () => {
      const taskId = 999;

      service.completeTask(taskId).subscribe(
        () => fail('deveria ter retornado erro'),
        (error) => {
          expect(error.status).toBe(404);
        }
      );

      const req = httpMock.expectOne(`${apiUrl}/${taskId}/complete`);
      req.flush('Not Found', { status: 404, statusText: 'Not Found' });
    });
  });
});
