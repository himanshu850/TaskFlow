import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

import { Task, TaskRequest } from '../models/task';

@Injectable({
  providedIn: 'root'
})
export class TaskService {

  private readonly http = inject(HttpClient);

  private readonly apiUrl =
    'http://localhost:8080/api/tasks';

  // Retrieve all tasks
  getAllTasks(): Observable<Task[]> {
    return this.http.get<Task[]>(this.apiUrl);
  }

  // Retrieve a single task
  getTaskById(id: number): Observable<Task> {
    return this.http.get<Task>(
      `${this.apiUrl}/${id}`
    );
  }

  // Create a task
  createTask(task: TaskRequest): Observable<Task> {
    return this.http.post<Task>(
      this.apiUrl,
      task
    );
  }

  // Update a task
  updateTask(
    id: number,
    task: TaskRequest
  ): Observable<Task> {
    return this.http.put<Task>(
      `${this.apiUrl}/${id}`,
      task
    );
  }

  // Delete a task
  deleteTask(id: number): Observable<void> {
    return this.http.delete<void>(
      `${this.apiUrl}/${id}`
    );
  }
}