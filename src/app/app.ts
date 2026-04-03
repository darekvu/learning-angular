import { Component, signal } from '@angular/core';
import { Header } from './header/header';
import { DUMMY_USERS } from './dummy-users';
import { User } from './user/user';
import { Tasks } from './tasks/tasks';
@Component({
  selector: 'app-root',
  imports: [Header, User, Tasks],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {
  users = DUMMY_USERS;
  selectedUserId?: string;

  get selectedUser() {
    return this.users.find((user) => user.id === this.selectedUserId)!;
  }
  whatever = (id: string) => {
    this.selectedUserId = id;
  };
}
