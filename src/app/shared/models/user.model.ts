export interface Department {
  id : number;
  name: string;
}

export interface Role {
  id : number;
  name: string;
}

export interface User {
  id?: number;
  firstName: string;
  lastName: string;
  email: string;
  deptId?: number;
  roleId?: number;
  managerId?: number | null;
  department: Department;
  role: Role;
}

// Body for POST /api/User and PUT /api/User/{id} (password optional on update)
export interface UserRequest {
  firstName: string;
  lastName: string;
  email: string;
  password?: string;
  deptId: number;
  roleId: number;
  managerId: number; // 0 = no manager (backend int hai, null nahi leta)
}

// GET api/Department/search item
export interface DepartmentWithCount {
  id : number;
  name: string;
  userCount: number;
}
