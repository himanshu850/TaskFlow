import {
  Component,
  input,
  output,
  model
} from '@angular/core';

import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-task-form',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './task-form.html',
  styleUrl: './task-form.css'
})
export class TaskForm {

  // Two-way bindable values
  title = model('');
  description = model('');

  // Read-only inputs
  editingId = input<number | null>(null);
  busy = input(false);

  // Output events
  save = output<void>();
  cancelEdit = output<void>();

  onSubmit(): void {

    if (!this.title().trim() || this.busy()) {
      return;
    }

    this.save.emit();
  }

  onCancel(): void {
    this.cancelEdit.emit();
  }
}