import { Component } from '@angular/core';
import { DepartmentService } from '../../../shared/services/department';
import { UserService } from '../../../shared/services/user';
import { inject } from '@angular/core';
import { OnInit } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Department, User } from '../../../shared/models/user.model';

@Component({
  selector: 'app-dashboard',
  imports: [RouterLink],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.css',
})
export class Dashboard implements OnInit {
  private departmentService = inject(DepartmentService);
  private userService = inject(UserService);

  departments: Department[] = [];
  users: User[] = [];

  ngOnInit() {
    this.departmentService.getAll().subscribe(data => {
      this.departments = data;
    });

    this.userService.getAll().subscribe(data => {
      this.users = data;
    });
  }
}
