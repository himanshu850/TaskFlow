import {
  Component,
  input,
  output
} from '@angular/core';

import { Task } from '../../models/task';

@Component({
  selector: 'app-task-card',
  standalone: true,
  imports: [],
  templateUrl: './task-card.html',
  styleUrl: './task-card.css'
})
export class TaskCard {

  // Inputs from parent
  task = input.required<Task>();
  busy = input(false);

  // Outputs to parent
  edit = output<Task>();
  remove = output<number>();
  toggle = output<Task>();

  onEdit(): void {
    this.edit.emit(this.task());
  }

  onDelete(): void {
    this.remove.emit(this.task().id);
  }

  onToggle(): void {
    this.toggle.emit(this.task());
  }
}