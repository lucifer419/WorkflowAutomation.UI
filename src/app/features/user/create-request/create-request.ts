import { Component, inject, signal } from '@angular/core';
import { PurchaseRequestService } from '../../../shared/services/purchaserequest';
import { FormsModule } from '@angular/forms';
import { CreateRequestModel, PurchaseRequestModel } from '../../../shared/models/purchaserequest.model';
import { Department } from '../../../shared/models/user.model';
import { DepartmentService } from '../../../shared/services/department';

@Component({
  selector: 'app-create-request',
  imports: [FormsModule],
  templateUrl: './create-request.html',
  styleUrl: './create-request.css',
})

export class CreateRequest {

  private createRequest = inject(PurchaseRequestService);
  private departmentService = inject(DepartmentService);
  departmentResponse = signal<Department[]>([]);
  request: CreateRequestModel = {
    name: '',
    description: '',
    isActive: true,
  };
  submitRequest() {
    console.log(JSON.stringify(this.request, null, 2));
    this.createRequest.createRequest(this.request).subscribe({
      next: (response) => {
        alert('Request created successfully. ID: ' + response.id);

        this.request = {
          name : '',
           description: '',
           isActive: true,
        };
      },
      error: (error) => {
        console.error(error);
        alert('Failed to create request');
      }
    });
  }
  ngOnInit(){
    this.departmentService.getAll().subscribe((data) => {
      this.departmentResponse.set(data);
    }
  )};
}



