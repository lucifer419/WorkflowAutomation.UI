import { Component } from '@angular/core';
import{UserService} from '../../../shared/services/user';
import { inject } from '@angular/core';
import { OnInit } from '@angular/core';
import { CommonModule } from '@angular/common'; 
import { signal } from '@angular/core';
import { User, UserRequest, Department, Role } from '../../../shared/models/user.model';
import { FormsModule } from '@angular/forms';
import { DepartmentService } from '../../../shared/services/department';
import { RoleService } from '../../../shared/services/role';
//CommonModule Angular ka built-in module hai jo basic directives aur pipes deta hai, jo templates (HTML) mein roz use hote hain.

//Directives: *ngIf, *ngFor, ngClass, ngStyle, ngSwitch
//Pipes: date, currency, uppercase, lowercase, json, async

@Component({
  selector: 'app-users',
  imports: [CommonModule, FormsModule],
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
  private departmentService = inject(DepartmentService);
  private roleService = inject(RoleService);
  users = signal<User[]>([]);
  departments = signal<Department[]>([]);
  roles = signal<Role[]>([]);

  showForm = signal(false);
  editingId = signal<number | null>(null);
  error = signal('');
  form: UserRequest = this.emptyForm();

  ngOnInit() {
    this.loadUsers();
    this.departmentService.getAll().subscribe(d => this.departments.set(d));
    this.roleService.getAll().subscribe(r => this.roles.set(r));
  }

  loadUsers() {
    this.userService.getAll().subscribe(data => {
      this.users.set(data);
    });
  }

  emptyForm(): UserRequest {
    return { firstName: '', lastName: '', email: '', password: '', deptId: 0, roleId: 0, managerId: 0 };
  }

  openAdd() {
    this.editingId.set(null);
    this.form = this.emptyForm();
    this.error.set('');
    this.showForm.set(true);
  }

  openEdit(u: User) {
    this.editingId.set(u.id!);
    this.form = {
      firstName: u.firstName,
      lastName: u.lastName,
      email: u.email,
      password: '',
      deptId: u.deptId ?? u.department?.id,
      roleId: u.roleId ?? u.role?.id,
      managerId: u.managerId ?? 0
    };
    this.error.set('');
    this.showForm.set(true);
  }

  // manager select hone par uska department auto set hota hai (backend bhi yahi karta hai)
  onManagerChange() {
    const manager = this.users().find(u => u.id === this.form.managerId);
    if (manager) {
      this.form.deptId = manager.deptId ?? manager.department?.id;
    }
  }

  clear() {
    this.form = this.emptyForm();
    this.error.set('');
  }

  cancel() {
    this.showForm.set(false);
  }

  save() {
    const body: UserRequest = { ...this.form, managerId: this.form.managerId || 0 };
    // password optional on update: send only when entered
    if (this.editingId() !== null && !body.password) {
      delete body.password;
    }
    const id = this.editingId();
    const request = id === null ? this.userService.create(body) : this.userService.update(id, body);
    request.subscribe({
      next: () => {
        this.showForm.set(false);
        this.loadUsers();
      },
      error: err => this.error.set(err.error?.message ?? 'Something went wrong')
    });
  }

  remove(u: User) {
    if (!confirm(`Delete ${u.firstName} ${u.lastName}?`)) return;
    this.userService.delete(u.id!).subscribe({
      next: () => this.loadUsers(),
      error: err => alert(err.error?.message ?? 'Delete failed')
    });
  }
}
