import { Component, input } from '@angular/core';
import { UserModel } from '../../models/user.model';
import { CurrencyPipe, DatePipe } from '@angular/common';
import { NationalCodePipe } from '../../pipes/nationalcode.pipe';

@Component({
  selector: 'app-user',
  imports: [DatePipe, CurrencyPipe, NationalCodePipe],
  templateUrl: './user.html',
  styleUrl: './user.css',
})
export class UserComponent {
  user = input.required<UserModel>();
  
}
