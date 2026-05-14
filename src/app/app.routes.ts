import { Routes } from '@angular/router';
import { authGuard } from './core/guards/auth-guard';

export const routes: Routes = [
  // ================= LOGIN ROUTE =================
  {
    path: 'login',
    loadComponent: () => import('./features/auth/login/login').then((m) => m.Login),
  },

  // ================= REGISTER ROUTE =================
  {
    path: 'register',
    loadComponent: () => import('./features/auth/register/register').then((m) => m.Register),
  },

  // ================= EMPLOYEE ROUTES =================
  {
    path: 'employees',
    canActivate: [authGuard],
    children: [
      // ================= EMPLOYEE LIST =================
      {
        path: '',
        loadComponent: () =>
          import('./features/employee-list/employee-list').then((m) => m.EmployeeList),
      },

      // ================= ADD EMPLOYEE =================
      {
        path: 'add-employee',
        loadComponent: () =>
          import('./features/employee-form/employee-form').then((m) => m.EmployeeForm),
      },

      // ================= EDIT EMPLOYEE =================
      {
        path: 'edit-employee/:id',
        loadComponent: () =>
          import('./features/employee-form/employee-form').then((m) => m.EmployeeForm),
      },
    ],
  },
  // ================= DEFAULT ROUTE =================
  // Redirects empty path to login page
  { path: '', redirectTo: 'login', pathMatch: 'full' },

  // ================= 404 NOT FOUND ROUTE =================
  {
    path: '**',
    loadComponent: () => import('./features/not-found/not-found').then((m) => m.NotFound),
  },
];
