
// import { Routes } from '@angular/router';
// import { Login } from './features/auth/login/login';
// import { Dashboard } from './features/admin/dashboard/dashboard';
// import { Users } from './features/admin/users/users';
// import { Departments } from './features/admin/department/department';
// import { Purchaserequest } from './features/admin/purchaserequest/purchaserequest';
// import { Layout } from './features/admin/layout/layout';

// export const routes: Routes = [
//   { path: '', redirectTo: 'login', pathMatch: 'full' },
//   { path: 'login', component: Login },

//   {
//     path: '',
//     component: Layout,
//     children: [
//       { path: 'dashboard', component: Dashboard },
//       { path: 'users', component: Users },
//       { path: 'departments', component: Departments },
//       { path: 'purchaserequest', component: Purchaserequest },
//       { path: '', redirectTo: 'dashboard', pathMatch: 'full' }
//     ]
//   },

//   { path: '**', redirectTo: 'login' }
// ];

import { Routes } from '@angular/router';
import { Login } from './features/auth/login/login';
import { Dashboard } from './features/admin/dashboard/dashboard';
import { Users } from './features/admin/users/users';
import { Departments } from './features/admin/department/department';
import { Purchaserequest } from './features/admin/purchaserequest/purchaserequest';
import { Layout } from './features/admin/layout/layout';

import { UserLayout } from './features/user/user-layout/user-layout';
import { UserDashboard } from './features/user/user-dashboard/user-dashboard';
import { CreateRequest } from './features/user/create-request/create-request';
import { MyRequests } from './features/user/my-requests/my-requests';

export const routes: Routes = [
  {
    path: '',
    redirectTo: 'login',
    pathMatch: 'full'
  },
  {
    path: 'login',
    component: Login
  },

  // Admin Panel
  {
    path: 'admin',
    component: Layout,
    children: [
      { path: 'dashboard', component: Dashboard },
      { path: 'users', component: Users },
      { path: 'departments', component: Departments },
      { path: 'purchaserequest', component: Purchaserequest },
      { path: '', redirectTo: 'dashboard', pathMatch: 'full' }
    ]
  },

  // User Panel
  {
    path: 'user',
    component: UserLayout,
    children: [
      { path: 'dashboard', component: UserDashboard },
      { path: 'create-request', component: CreateRequest },
      { path: 'my-requests', component: MyRequests },
      { path: '', redirectTo: 'dashboard', pathMatch: 'full' }
    ]
  },

  {
    path: '**',
    redirectTo: 'login'
  }
];
