import { CommonModule } from '@angular/common';
import { Component, inject, OnInit } from '@angular/core';

import { ReactiveFormsModule, FormBuilder, Validators, FormGroup } from '@angular/forms';

import { Router, ActivatedRoute, RouterModule } from '@angular/router';

import { EmployeeService } from '../../core/services/employee-service';

@Component({
  selector: 'app-employee-form',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterModule],
  templateUrl: './employee-form.html',
  styleUrl: './employee-form.css',
})
export class EmployeeForm implements OnInit {
  form!: FormGroup;

  id: number | null = null;

  // DB DATA

  departments: any[] = [];

  positions: any[] = [];

  experiences: any[] = [];

  private fb = inject(FormBuilder);
  private service = inject(EmployeeService);
  private router = inject(Router);
  private route = inject(ActivatedRoute);

  ngOnInit(): void {
    this.initForm();

    // LOAD DROPDOWNS
    this.loadDropdowns();

    const paramId = this.route.snapshot.paramMap.get('id');

    this.id = paramId ? Number(paramId) : null;

    // EDIT MODE
    if (this.id) {
      this.loadEmployee(this.id);
    }
  }

  // ================= FORM =================

  initForm(): void {
    this.form = this.fb.group({
      name: ['', [Validators.required, Validators.minLength(3)]],

      email: ['', [Validators.required, Validators.email]],

      department: ['', Validators.required],

      position: ['', Validators.required],

      experience: ['', Validators.required],

      salary: ['', [Validators.required, Validators.min(1000)]],
    });
  }

  // ================= LOAD DROPDOWNS =================

  loadDropdowns(): void {
    this.service.getDepartments().subscribe({
      next: (data) => {
        this.departments = data;
      },
    });

    this.service.getPositions().subscribe({
      next: (data) => {
        this.positions = data;
      },
    });

    this.service.getExperiences().subscribe({
      next: (data) => {
        this.experiences = data;
      },
    });
  }

  // ================= LOAD EMPLOYEE =================

  loadEmployee(id: number): void {
    this.service.getById(id).subscribe({
      next: (data: any) => {
        this.form.patchValue({
          name: data.name,

          email: data.email,

          // EXISTING VALUES
          department: data.department?.name,

          position: data.position?.level,

          experience: data.experience?.range,

          salary: data.salary,
        });
      },

      error: (err) => {
        console.error('Failed to load employee', err);
      },
    });
  }

  // ================= SUBMIT =================

  submit(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    const formValue = this.form.value;

    const employeeData = {
      name: formValue.name,

      email: formValue.email,

      department: {
        name: formValue.department,
      },

      position: {
        level: formValue.position,
      },

      experience: {
        range: formValue.experience,
      },

      salary: formValue.salary,
    };

    // ================= UPDATE =================

    if (this.id) {
      this.service.update(this.id, employeeData).subscribe({
        next: () => {
          this.router.navigate(['/employees']);
        },
      });
    }

    // ================= ADD =================
    else {
      this.service.add(employeeData).subscribe({
        next: () => {
          this.router.navigate(['/employees']);
        },
      });
    }
  }

  // ================= LOGOUT =================

  logout(): void {
    localStorage.clear();

    this.router.navigate(['/login']);
  }
}
