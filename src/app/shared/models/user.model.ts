export interface Department {
  id : number;
  name: string;
}

export interface Role {
  id : number;
  name: string;
}

export interface User {
  firstName: string;
  lastName: string;
  email: string;
  department: Department;
  role: Role;
}