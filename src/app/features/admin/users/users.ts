import { Component } from '@angular/core';
import{UserService} from '../../../shared/services/user';
import { inject } from '@angular/core';
import { OnInit } from '@angular/core';
import { CommonModule } from '@angular/common'; 
import { signal } from '@angular/core';
import { User } from '../../../shared/models/user.model';
//CommonModule Angular ka built-in module hai jo basic directives aur pipes deta hai, jo templates (HTML) mein roz use hote hain.

//Directives: *ngIf, *ngFor, ngClass, ngStyle, ngSwitch
//Pipes: date, currency, uppercase, lowercase, json, async

@Component({
  selector: 'app-users',
  imports: [CommonModule],
  templateUrl: './users.html',
  styleUrl: './users.css',
})
//Oninit is a lifecycle hook that is called after Angular has initialized all data-bound properties of a directive. 
// It is used to perform any additional initialization tasks for the component, 
// such as fetching data from a service or setting up event listeners.
//- OnInit: Angular ka lifecycle interface hai, jo component initialize hone par ngOnInit() method define karne ke liye use hota hai.
//- ngOnInit(): Component initialize hone ke baad automatically call hone wala method hai.
//  Ismein API calls aur initial data loading kar sakte hain.
export class Users implements OnInit {
  private userService = inject(UserService);
  users = signal<User[]>([]);

  ngOnInit() {
    this.userService.getAll().subscribe(data => {
      this.users.set(data);
    });
  }
}
