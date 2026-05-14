import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';

// ================= EMPLOYEE SERVICE =================
// Handles all API calls related to Employee CRUD + dropdown data

@Injectable({
  providedIn: 'root',
})
export class EmployeeService {
  // =========================================================
  // BASE API URL (Spring Boot backend)
  // =========================================================
  baseUrl = 'https://gaurav-employee-hr-management-app-backend.onrender.com/employees';

  private http = inject(HttpClient);

  // ================= EMPLOYEE CRUD =================

  // GET ALL EMPLOYEES
  getAll(): Observable<any> {
    return this.http.get(`${this.baseUrl}`);
  }

  // GET EMPLOYEE BY ID
  getById(id: number): Observable<any> {
    return this.http.get(`${this.baseUrl}/${id}`);
  }

  // ADD NEW EMPLOYEE
  add(emp: any): Observable<any> {
    return this.http.post(`${this.baseUrl}`, emp);
  }

  // UPDATE EXISTING EMPLOYEE
  update(id: number, emp: any): Observable<any> {
    return this.http.put(`${this.baseUrl}/${id}`, emp);
  }

  // DELETE EMPLOYEE
  delete(id: number): Observable<any> {
    return this.http.delete(`${this.baseUrl}/${id}`);
  }

  // ================= DROPDOWN APIs =================
  // Used for HR form selections

  // GET ALL DEPARTMENTS
  getDepartments(): Observable<any> {
    return this.http.get(`${this.baseUrl}/departments`);
  }

  // GET ALL POSITIONS
  getPositions(): Observable<any> {
    return this.http.get(`${this.baseUrl}/positions`);
  }

  // GET ALL EXPERIENCE LEVELS
  getExperiences(): Observable<any> {
    return this.http.get(`${this.baseUrl}/experiences`);
  }
}
