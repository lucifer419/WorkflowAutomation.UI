import { Component } from '@angular/core';
import { DepartmentService } from '../../../shared/services/department';
import { inject } from '@angular/core';
import { signal } from '@angular/core';
import { OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { DepartmentWithCount } from '../../../shared/models/user.model';
import { Pagination } from '../../../shared/components/pagination/pagination';


@Component({
  selector: 'app-department',
  imports: [FormsModule, Pagination],
  templateUrl: './department.html',
  styleUrl: './department.css',
})
export class Departments implements OnInit {
  private departmentService = inject(DepartmentService);
  departments = signal<DepartmentWithCount[]>([]);
  page = signal(1);
  pageSize = 10;
  totalPages = signal(0);
  totalCount = signal(0);
  searchText = '';

  // add / edit form
  showForm = signal(false);
  editingId = signal<number | null>(null);
  name = '';
  error = signal('');

  ngOnInit() {
    this.load();
  }

  load() {
    this.departmentService.search(this.searchText, this.page(), this.pageSize).subscribe(data => {
      this.departments.set(data.items);
      this.page.set(data.page);
      this.totalPages.set(data.totalPages);
      this.totalCount.set(data.totalCount);
    });
  }

  // naya search hamesha page 1 se
  applySearch() {
    this.page.set(1);
    this.load();
  }

  clearSearch() {
    this.searchText = '';
    this.applySearch();
  }

  goToPage(page: number) {
    this.page.set(page);
    this.load();
  }

  openAdd() {
    this.editingId.set(null);
    this.name = '';
    this.error.set('');
    this.showForm.set(true);
  }

  openEdit(d: DepartmentWithCount) {
    this.editingId.set(d.id);
    this.name = d.name;
    this.error.set('');
    this.showForm.set(true);
  }

  cancel() {
    this.showForm.set(false);
  }

  save() {
    const id = this.editingId();
    const request = id === null
      ? this.departmentService.create(this.name)
      : this.departmentService.update(id, this.name);
    request.subscribe({
      next: () => {
        this.showForm.set(false);
        this.load();
      },
      // duplicate naam par backend 400 + message deta hai
      error: err => this.error.set(err.error?.message ?? 'Something went wrong')
    });
  }

  remove(d: DepartmentWithCount) {
    if (!confirm(`Delete ${d.name}?`)) return;
    this.departmentService.delete(d.id).subscribe({
      next: () => this.load(),
      // users hone par backend 400 deta hai
      error: err => alert(err.error?.message ?? 'Delete failed')
    });
  }
}
