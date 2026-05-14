import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';

// ================= AUTH GUARD =================
// Protects routes by checking if user is logged in
// If not authenticated → redirects to login page

export const authGuard: CanActivateFn = (route, state) => {
  // Inject Angular Router for navigation
  const router = inject(Router);

  try {
    // =========================================================
    // GET USER FROM LOCAL STORAGE
    // =========================================================
    const user = JSON.parse(localStorage.getItem('user') || 'null');

    // =========================================================
    // CHECK AUTHENTICATION
    // If user does not exist → block access
    // =========================================================
    if (!user) {
      router.navigate(['/login']);
      return false;
    }

    // User exists → allow route access
    return true;
  } catch (e) {
    // =========================================================
    // ERROR HANDLING
    // If localStorage data is corrupted → redirect to login
    // =========================================================
    router.navigate(['/login']);
    return false;
  }
};
