import { Component, input, Input } from '@angular/core';
import { Task } from './task/task';

@Component({
  selector: 'app-tasks',
  imports: [Task],
  templateUrl: './tasks.html',
  styleUrl: './tasks.css',
})
export class Tasks {
  // user_name = input.required<string>();
  @Input({ required: true }) userId!: string;
  @Input({ required: true }) name!: string;
  tasks = [
    {
      taskId: 't1',
      userId: 'u1',
      title: 'Master Angular',
      summary: 'Learn the fundamentals of Angular',
      dueDate: '2025-12-31',
    },
    {
      taskId: 't2',
      userId: 'u1',
      title: 'Build a REST API',
      summary: 'Create a RESTful API with Node.js and Express',
      dueDate: '2025-12-31',
    },
    {
      taskId: 't3',
      userId: 'u1',
      title: 'Create a Database Schema',
      summary: 'Design a database schema for the application',
      dueDate: '2025-12-31',
    },
  ];

  get selectedUserTasks() {
    return this.tasks.filter((task) => task.userId === this.userId);
  }

  onCompleteTask(id: string) {
    this.tasks = this.tasks.filter((task) => task.taskId !== id);
  }
}
