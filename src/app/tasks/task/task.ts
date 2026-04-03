import { Component, Input, Output, EventEmitter } from '@angular/core';
import { UserTask } from './task.model';
@Component({
  selector: 'app-task',
  imports: [],
  templateUrl: './task.html',
  styleUrl: './task.css',
})
export class Task {
  @Input({ required: true }) userTask!: UserTask;

  @Output() complete = new EventEmitter<string>();

  onCompleteTask() {
    this.complete.emit(this.userTask.taskId);
  }
}
