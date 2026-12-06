import { Component, inject } from '@angular/core';
import { ButtonDirectives } from '../directives/button.directives';
import { UserComponent } from './user/user';
import {UserService} from '../services/user.service'

@Component({
  selector: 'app-users',
  imports: [ButtonDirectives, UserComponent],
  templateUrl: './users.html',
  styleUrl: './users.css',
})
export class UsersComponent {

  private userService = inject(UserService);

  allUsers = this.userService.allUsers;

  innerClick() {
    console.log('hi from the users component');
  }
}
