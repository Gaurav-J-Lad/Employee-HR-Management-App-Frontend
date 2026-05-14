import { Component, inject } from '@angular/core';
import { ReactiveFormsModule, FormBuilder, Validators } from '@angular/forms';
import { RouterModule, Router } from '@angular/router';
import { AuthService } from '../../../core/services/auth-service';
@Component({
  selector: 'app-login',
  standalone: true,
  imports: [ReactiveFormsModule, RouterModule],
  templateUrl: './login.html',
  styleUrls: ['./login.css'],
})
export class Login {
  // ================= DEPENDENCY INJECTION =================
  // Using Angular 20 inject() API instead of constructor injection

  private fb = inject(FormBuilder);
  private auth = inject(AuthService);
  private router = inject(Router);

  // ================= REACTIVE LOGIN FORM =================
  // Handles username & password with validation rules

  loginForm = this.fb.group({
    username: ['', [Validators.required, Validators.minLength(3)]],
    password: ['', [Validators.required, Validators.minLength(4)]],
  });

  // =========================================================
  // LOGIN FUNCTION
  // =========================================================

  login() {
    // stop execution if form is invalid
    if (this.loginForm.invalid) return;

    // call backend login API
    this.auth.login(this.loginForm.value).subscribe((res: any) => {
      // store user data in auth service / localStorage
      this.auth.setUser(res);

      // navigate to employees list after successful login
      this.router.navigate(['/employees']);
    });
  }
}
