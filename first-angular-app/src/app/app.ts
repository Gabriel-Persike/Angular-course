import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Header } from './header/header';
import { User } from "./user/user"
import { DUMMY_USERS } from './dummy-users';
import {Tasks} from "./tasks/tasks"


@Component({
  selector: 'app-root',
  imports: [RouterOutlet, Header, User, Tasks],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('first-angular-app');

  selectedUserId:string = "";

  users = DUMMY_USERS

  onSelectUser(id:string){
    console.log(id)
    this.selectedUserId=id;
  }

  get selectedUser(){
    var found = this.users.find(e=>e.id == this.selectedUserId);
    if (found) {
      return found;
    }
    return null;
  }
}
