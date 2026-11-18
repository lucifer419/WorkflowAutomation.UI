import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { Auth } from '../auth';

// Route data mein `roles: ['Admin']` dena hai; login na ho ya role match na ho to redirect
export const roleGuard: CanActivateFn = (route) => {
  const auth = inject(Auth);
  const router = inject(Router);

  if (!auth.isLoggedIn()) {
    return router.createUrlTree(['/login']);
  }

  const allowed: string[] = route.data?.['roles'] ?? [];
  const denied: string[] = route.data?.['denyRoles'] ?? [];
  const role = auth.getRole();
  const match = (list: string[]) => !!role && list.some(r => r.toLowerCase() === role.toLowerCase());

  // denyRoles: sirf ye roles block, baaki sab allow
  if (denied.length > 0 ? !match(denied) : (allowed.length === 0 || match(allowed))) {
    return true;
  }

  return router.createUrlTree([auth.homeRoute()]);
};
