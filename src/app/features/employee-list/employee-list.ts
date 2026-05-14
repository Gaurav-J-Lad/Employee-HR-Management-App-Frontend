import { CommonModule } from '@angular/common';
import { Component, inject, OnInit } from '@angular/core';
import { Router, RouterModule } from '@angular/router';

import { EmployeeService } from '../../core/services/employee-service';

@Component({
  selector: 'app-employee-list',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './employee-list.html',
  styleUrl: './employee-list.css',
})
export class EmployeeList implements OnInit {
  employees: any[] = [];

  private service = inject(EmployeeService);
  private router = inject(Router);

  ngOnInit(): void {
    this.loadEmployees();
  }

  loadEmployees(): void {
    this.service.getAll().subscribe({
      next: (data: any) => (this.employees = data),
      error: (err) => console.error('Failed to load employees', err),
    });
  }

  delete(id: number): void {
    const confirmDelete = confirm('Are you sure you want to delete this employee?');

    if (!confirmDelete) return;

    this.service.delete(id).subscribe({
      next: () => this.loadEmployees(),
      error: (err) => console.error('Delete failed', err),
    });
  }

  edit(id: number): void {
    this.router.navigate(['/employees/edit-employee', id]);
  }

  // ================= LOGOUT =================
  logout(): void {
    localStorage.clear();
    this.router.navigate(['/login']);
  }
}
