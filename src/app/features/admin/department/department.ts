import { Component } from '@angular/core';
import { DepartmentService } from '../../../shared/services/department';
import { inject } from '@angular/core';
import { signal } from '@angular/core';
import { OnInit } from '@angular/core';
import { Department } from '../../../shared/models/user.model';


@Component({
  selector: 'app-department',
  imports: [],
  templateUrl: './department.html',
  styleUrl: './department.css',
})
export class Departments implements OnInit {
  private departmentService = inject(DepartmentService);
  departments = signal<Department[]>([]);

  ngOnInit() {
    this.departmentService.getAll().subscribe(data => {
      this.departments.set(data);
    });
  }
}
