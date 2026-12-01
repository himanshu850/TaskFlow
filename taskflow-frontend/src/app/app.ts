import {
  Component,
  OnInit,
  inject,
  signal,
  computed
} from '@angular/core';

import { FormsModule } from '@angular/forms';
import { finalize } from 'rxjs';

import { Task, TaskRequest } from './models/task';
import { TaskService } from './services/task.service';
import { Dashboard } from './components/dashboard/dashboard';
import { TaskForm } from './components/task-form/task-form';
import { TaskCard } from './components/task-card/task-card';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [FormsModule, Dashboard, TaskForm, TaskCard],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App implements OnInit {

  private readonly taskService = inject(TaskService);

  tasks = signal<Task[]>([]);
  errorMessage = signal('');
  saving = signal(false);
  loading = signal(false);

  title = '';
  description = '';

  // Stores the ID of the task being edited
  editingId = signal<number | null>(null);

  // Dashboard statistics

totalTasks = computed(() =>
  this.tasks().length
);

completedTasks = computed(() =>
  this.tasks().filter(task => task.completed).length
);

pendingTasks = computed(() =>
  this.totalTasks() - this.completedTasks()
);

completionPercentage = computed(() => {

  if (this.totalTasks() === 0) {
    return 0;
  }

  return Math.round(
    (this.completedTasks() / this.totalTasks()) * 100
  );

});
  // Search and filter state

searchTerm = signal('');

filter = signal<
  'all' | 'completed' | 'pending'
>('all');

// Filtered and searched tasks

filteredTasks = computed(() => {

  const search = this.searchTerm()
    .trim()
    .toLowerCase();

  const selectedFilter = this.filter();

  return this.tasks().filter(task => {

    const matchesSearch =
      task.title.toLowerCase().includes(search) ||
      (task.description ?? '')
        .toLowerCase()
        .includes(search);

    const matchesFilter =
      selectedFilter === 'all' ||
      (selectedFilter === 'completed' &&
        task.completed) ||
      (selectedFilter === 'pending' &&
        !task.completed);

    return matchesSearch && matchesFilter;

  });

});

// Reset search and filters

clearFilters(): void {
  this.searchTerm.set('');
  this.filter.set('all');
}


  ngOnInit(): void {
    this.loadTasks();
  }

  // READ - Retrieve all tasks
  loadTasks(): void {

    if (this.loading() || this.saving()) {
      return;
    }

    this.loading.set(true);
    this.errorMessage.set('');

    this.taskService.getAllTasks()
      .pipe(
        finalize(() => this.loading.set(false))
      )
      .subscribe({
        next: (data) => {
          this.tasks.set(data);
        },
        error: (error) => {
          console.error(error);
          this.errorMessage.set(
            'Unable to load tasks'
          );
        }
      });
  }

  // CREATE or UPDATE
  saveTask(): void {

    if (!this.title.trim() ||
        this.saving() ||
        this.loading()) {
      return;
    }

    this.saving.set(true);
    this.errorMessage.set('');

    const id = this.editingId();

    const existingTask = this.tasks()
      .find(task => task.id === id);

    const task: TaskRequest = {
      title: this.title.trim(),
      description: this.description.trim() || null,
      completed: existingTask?.completed ?? false
    };

    const request = id === null
      ? this.taskService.createTask(task)
      : this.taskService.updateTask(id, task);

    request
      .pipe(
        finalize(() => this.saving.set(false))
      )
      .subscribe({
        next: (savedTask) => {

          if (id === null) {

            this.tasks.update(tasks => [
              ...tasks,
              savedTask
            ]);

          } else {

            this.tasks.update(tasks =>
              tasks.map(item =>
                item.id === id
                  ? savedTask
                  : item
              )
            );

          }

          this.resetForm();
        },
        error: (error) => {
          console.error(error);
          this.errorMessage.set(
            'Unable to save the task'
          );
        }
      });
  }

  // EDIT - Populate form with existing data
  editTask(task: Task): void {

    this.editingId.set(task.id);
    this.title = task.title;
    this.description = task.description ?? '';

  }

  // UPDATE - Toggle completion status
  toggleTask(task: Task): void {

    if (this.saving() || this.loading()) {
      return;
    }

    this.saving.set(true);
    this.errorMessage.set('');

    const updatedTask: TaskRequest = {
      title: task.title,
      description: task.description,
      completed: !task.completed
    };

    this.taskService
      .updateTask(task.id, updatedTask)
      .pipe(
        finalize(() => this.saving.set(false))
      )
      .subscribe({
        next: (savedTask) => {

          this.tasks.update(tasks =>
            tasks.map(item =>
              item.id === savedTask.id
                ? savedTask
                : item
            )
          );

        },
        error: (error) => {
          console.error(error);
          this.errorMessage.set(
            'Unable to update the task status'
          );
        }
      });
  }

  // DELETE - Remove a task
  deleteTask(id: number): void {

    if (this.saving() || this.loading()) {
      return;
    }

    if (!window.confirm(
        'Are you sure you want to delete this task?'
    )) {
      return;
    }

    this.saving.set(true);
    this.errorMessage.set('');

    this.taskService.deleteTask(id)
      .pipe(
        finalize(() => this.saving.set(false))
      )
      .subscribe({
        next: () => {

          this.tasks.update(tasks =>
            tasks.filter(task => task.id !== id)
          );

          if (this.editingId() === id) {
            this.resetForm();
          }

        },
        error: (error) => {
          console.error(error);
          this.errorMessage.set(
            'Unable to delete the task'
          );
        }
      });
  }

  // Clear the form and exit editing mode
  resetForm(): void {

    this.title = '';
    this.description = '';
    this.editingId.set(null);

  }
}