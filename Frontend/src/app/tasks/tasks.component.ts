import { Component, OnInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { TaskService, Task } from '../task.service';
import { LanguageService } from '../language.service';
import { Subscription } from 'rxjs';

@Component({
  selector: 'app-tasks',
  standalone: true,
  imports: [CommonModule, RouterModule, FormsModule],
  templateUrl: './tasks.component.html',
  styleUrls: ['./tasks.component.css']
})
export class TasksComponent implements OnInit, OnDestroy {
  tasks: Task[] = [];
  filteredTasks: Task[] = [];
  statusFilter = '';
  sortBy = 'date';
  searchTerm = '';
  private languageSubscription: Subscription = new Subscription();

  constructor(
    private taskService: TaskService,
    public languageService: LanguageService
  ) { }

  ngOnInit(): void {
    this.loadTasks();
    this.languageSubscription = this.languageService.currentLanguage$.subscribe(() => {
      this.applyFiltersAndSort();
    });
  }

  ngOnDestroy(): void {
    this.languageSubscription.unsubscribe();
  }

  loadTasks(): void {
    this.taskService.getTasks().subscribe(tasks => {
      this.tasks = tasks;
      this.applyFiltersAndSort();
    });
  }

  filterTasks(): void {
    this.applyFiltersAndSort();
  }

  sortTasks(): void {
    this.applyFiltersAndSort();
  }

  applyFiltersAndSort(): void {
    let filtered = this.tasks;

    if (this.searchTerm) {
      const term = this.searchTerm.toLowerCase();
      filtered = filtered.filter(task =>
        task.title.toLowerCase().includes(term) ||
        task.description.toLowerCase().includes(term)
      );
    }

    if (this.statusFilter) {
      filtered = filtered.filter(task => task.status === this.statusFilter);
    }

    if (this.sortBy === 'date') {
      filtered = filtered.sort((a, b) => new Date(b.creationDate).getTime() - new Date(a.creationDate).getTime());
    } else if (this.sortBy === 'title') {
      filtered = filtered.sort((a, b) => a.title.localeCompare(b.title));
    }

    this.filteredTasks = filtered;
  }

  deleteTask(id: number): void {
    if (confirm(this.languageService.translate('tasks.delete') + '?')) {
      this.taskService.deleteTask(id).subscribe(() => {
        alert(this.languageService.translate('tasks.delete') + ' ' + this.languageService.translate('task.form.save').toLowerCase() + '!');
        this.loadTasks();
      }, error => {
        alert('Erro ao ' + this.languageService.translate('tasks.delete').toLowerCase() + ' tarefa.');
      });
    }
  }

  toggleTaskStatus(task: Task): void {
    if (task.status === 'Pendente') {
      if (confirm('Deseja marcar esta tarefa como concluída?')) {
        this.taskService.completeTask(task.id).subscribe(updatedTask => {
          alert('Tarefa marcada como concluída!');
          this.loadTasks();
        }, error => {
          alert('Erro ao marcar tarefa como concluída.');
        });
      }
    }
  }
}