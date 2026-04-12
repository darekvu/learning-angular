import { Inject, Injectable } from '@angular/core';
import { type NewTaskData } from './task/task.model';

@Injectable({ providedIn: 'root' })
export class TasksService {
  private tasks = [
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

  constructor() {
    const tasks = localStorage.getItem('tasks');
    if (tasks) {
      this.tasks = JSON.parse(tasks);
    }
  }

  getUserTasks(userId: string) {
    return this.tasks.filter((task) => task.userId === userId);
  }
  addTask(taskData: NewTaskData, userId: string) {
    const newTask = {
      taskId: 't' + (this.tasks.length + 1),
      userId: userId,
      title: taskData.title,
      summary: taskData.summary,
      dueDate: taskData.date,
    };
    this.tasks.push(newTask);
    this.saveTasks();
  }
  removeTask(taskId: string) {
    this.tasks = this.tasks.filter((task) => task.taskId !== taskId);
    this.saveTasks();
  }

  private saveTasks() {
    localStorage.setItem('tasks', JSON.stringify(this.tasks));
  }
}
