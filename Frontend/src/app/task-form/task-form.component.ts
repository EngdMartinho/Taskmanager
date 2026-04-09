import { Component, OnInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { TaskService, Task } from '../task.service';
import { LanguageService } from '../language.service';
import { Subscription } from 'rxjs';

@Component({
  selector: 'app-task-form',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './task-form.component.html',
  styleUrls: ['./task-form.component.css']
})
export class TaskFormComponent implements OnInit, OnDestroy {
  task: any = { title: '', description: '', status: 'Pendente' };
  isEdit = false;
  isLoading = false;
  private languageSubscription: Subscription = new Subscription();

  constructor(
    private taskService: TaskService,
    private route: ActivatedRoute,
    public router: Router,
    public languageService: LanguageService
  ) { }

  ngOnInit(): void {
    const id = this.route.snapshot.params['id'];
    if (id) {
      this.isEdit = true;
      this.taskService.getTask(+id).subscribe(task => this.task = task);
    }
    this.languageSubscription = this.languageService.currentLanguage$.subscribe(() => {
      // Update status options when language changes
      if (this.task.status === 'Pendente' || this.task.status === 'Pending') {
        this.task.status = this.languageService.translate('status.pending');
      } else if (this.task.status === 'Concluída' || this.task.status === 'Completed') {
        this.task.status = this.languageService.translate('status.completed');
      }
    });
  }

  ngOnDestroy(): void {
    this.languageSubscription.unsubscribe();
  }

  saveTask(): void {
    this.isLoading = true;
    if (this.isEdit) {
      this.taskService.updateTask(this.task).subscribe({
        next: () => {
          alert(this.languageService.translate('task.form.save') + ' ' + this.languageService.translate('task.form.save').toLowerCase() + '!');
          this.router.navigate(['/tasks']);
        },
        error: () => {
          alert('Erro ao ' + this.languageService.translate('task.form.save').toLowerCase() + ' tarefa.');
          this.isLoading = false;
        }
      });
    } else {
      const taskData = {
        title: this.task.title,
        description: this.task.description,
        status: this.task.status
      };
      this.taskService.createTask(taskData).subscribe({
        next: () => {
          alert(this.languageService.translate('task.form.save') + ' ' + this.languageService.translate('task.form.save').toLowerCase() + '!');
          this.router.navigate(['/tasks']);
        },
        error: () => {
          alert('Erro ao ' + this.languageService.translate('task.form.save').toLowerCase() + ' tarefa.');
          this.isLoading = false;
        }
      });
    }
  }
}