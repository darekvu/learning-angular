import { Component, Input, input, computed, Output, EventEmitter, output } from '@angular/core';
import { UserData } from './user.model';
import { Card } from '../shared/card/card';
@Component({
  selector: 'app-user',
  imports: [Card],
  templateUrl: './user.html',
  styleUrl: './user.css',
})
export class User {
  @Input({ required: true }) user!: UserData;
  @Output() select = new EventEmitter<string>();
  @Input({ required: true }) selected: boolean = false;
  get imagePath() {
    return 'assets/users/' + this.user.avatar;
  }
  // avatar = input.required<string>();
  // name = input.required<string>();
  // id = input.required<string>();
  // select = output<string>();
  // imagePath = computed(() => 'assets/users/' + this.avatar);

  // onSelectUser() {
  // this.select.emit(this.id());
  // }

  onSelectUser() {
    this.select.emit(this.user.id);
  }
}
