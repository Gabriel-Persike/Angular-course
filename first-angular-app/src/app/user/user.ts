import { Component, EventEmitter, Input, Output } from '@angular/core';
import { UserInterface } from './user.inteface';

@Component({
  selector: 'app-user',
  imports: [],
  templateUrl: './user.html',
  styleUrl: './user.css',
})
export class User {
  @Input({required:true}) user!: UserInterface;
  @Output() select = new EventEmitter();

  get imagePath() {
    return 'assets/users/' + this.user.avatar;
  }

  onClickuser() {
    this.select.emit(this.user.id);
  }
}
