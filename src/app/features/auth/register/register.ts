import { Component, inject } from '@angular/core';
import { ReactiveFormsModule, FormBuilder, Validators } from '@angular/forms';
import { RouterModule, Router } from '@angular/router';
import { AuthService } from '../../../core/services/auth-service';
@Component({
  selector: 'app-register',
  standalone: true,
  imports: [ReactiveFormsModule, RouterModule],
  templateUrl: './register.html',
  styleUrls: ['./register.css'],
})
export class Register {
  // ================= DEPENDENCY INJECTION =================
  // Using Angular 20 inject() API

  private fb = inject(FormBuilder);
  private auth = inject(AuthService);
  private router = inject(Router);

  // ================= REACTIVE FORM =================
  // Handles user registration input with validation rules

  registerForm = this.fb.group({
    username: ['', [Validators.required, Validators.minLength(3)]],
    password: ['', [Validators.required, Validators.minLength(4)]],
  });

  // =========================================================
  // REGISTER USER FUNCTION
  // =========================================================

  register() {
    // prevent submission if form is invalid
    if (this.registerForm.invalid) return;

    // call backend API via auth service
    this.auth.register(this.registerForm.value).subscribe(() => {
      // redirect user to login page after successful registration
      this.router.navigate(['/login']);
    });
  }
}
