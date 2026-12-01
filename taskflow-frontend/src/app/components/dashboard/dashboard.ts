import {
  Component,
  input,
  computed
} from '@angular/core';

import { Task } from '../../models/task';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.css'
})
export class Dashboard {

  // Receive tasks from the parent component
  tasks = input.required<Task[]>();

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
      this.completedTasks() /
      this.totalTasks() * 100
    );

  });
}