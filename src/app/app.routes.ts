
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
import { ManagerLayout } from './features/manager/manager-layout/manager-layout';
import { ManagerDashboard } from './features/manager/manager-dashboard/manager-dashboard';
import { ManagerTeam } from './features/manager/manager-team/manager-team';
import { AuditLog } from './features/admin/audit-log/audit-log';
import { RequestDetails } from './features/request-details/request-details';
import { Profile } from './features/profile/profile';
import { Attendance } from './features/attendance/attendance';
import { Policies } from './features/policy/policies/policies';
import { PolicyAssistant } from './features/policy/policy-assistant/policy-assistant';
import { NewRequest } from './features/requests/new-request/new-request';
import { RequestsHub } from './features/requests/requests-hub/requests-hub';
import { LeaveApprovals } from './features/leave/leave-approvals/leave-approvals';
import { roleGuard } from './core/guards/role-guard';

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
    canActivate: [roleGuard],
    data: { roles: ['Admin'] },
    children: [
      { path: 'dashboard', component: Dashboard },
      { path: 'users', component: Users },
      { path: 'departments', component: Departments },
      { path: 'purchaserequest', component: Purchaserequest },
      { path: 'audit-log', component: AuditLog },
      { path: 'leave-approvals', component: LeaveApprovals },
      { path: 'policies', component: Policies },
      { path: 'policy-assistant', component: PolicyAssistant },
      { path: 'request/:id', component: RequestDetails },
      { path: '', redirectTo: 'dashboard', pathMatch: 'full' }
    ]
  },

  // User Panel
  {
    path: 'user',
    component: UserLayout,
    canActivate: [roleGuard],
    data: { denyRoles: ['Admin', 'Manager'] },
    children: [
      { path: 'dashboard', component: UserDashboard },
      // Purchase | Leave tabs (?type=leave)
      { path: 'create-request', component: NewRequest },
      { path: 'my-requests', component: RequestsHub },
      { path: 'profile', component: Profile },
      { path: 'attendance', component: Attendance },
      { path: 'policies', component: Policies },
      { path: 'policy-assistant', component: PolicyAssistant },
      { path: 'request/:id', component: RequestDetails },
      { path: '', redirectTo: 'dashboard', pathMatch: 'full' }
    ]
  },

  // Manager Panel
  {
    path: 'manager',
    component: ManagerLayout,
    canActivate: [roleGuard],
    data: { roles: ['Manager'] },
    children: [
      { path: 'dashboard', component: ManagerDashboard },
      { path: 'team', component: ManagerTeam },
      { path: 'leave-approvals', component: LeaveApprovals },
      // Purchase | Leave tabs (?type=leave)
      { path: 'create-request', component: NewRequest },
      { path: 'my-requests', component: RequestsHub },
      { path: 'profile', component: Profile },
      { path: 'attendance', component: Attendance },
      { path: 'policies', component: Policies },
      { path: 'policy-assistant', component: PolicyAssistant },
      { path: 'request/:id', component: RequestDetails },
      { path: '', redirectTo: 'dashboard', pathMatch: 'full' }
    ]
  },

  {
    path: '**',
    redirectTo: 'login'
  }
];
