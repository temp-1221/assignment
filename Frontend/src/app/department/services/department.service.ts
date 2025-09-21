import { Injectable } from "@angular/core";
import { HttpClient } from "@angular/common/http";
import { Observable } from "rxjs";
import { Department } from "../models/department";
import { environment } from "../../../environments/environment";

@Injectable({
  providedIn: "root",
})
export class DepartmentService {
  private baseUrl = "http://localhost:8081/collegemanagement/departments";

  constructor(private http: HttpClient) {}

  getAllDepartments(): Observable<Department[]> {
    return this.http.get<Department[]>(this.baseUrl);
  }

  getDepartmentById(id: number): Observable<Department> {
    return this.http.get<Department>(`${this.baseUrl}/${id}`);
  }

  createDepartment(department: Department): Observable<Department> {
    return this.http.post<Department>(this.baseUrl, department);
  }

  updateDepartment(id: number, department: Department): Observable<Department> {
    return this.http.put<Department>(`${this.baseUrl}/${id}`, department);
  }

  deleteDepartment(id: number): Observable<number | null> {
    return this.http.delete<number | null>(`${this.baseUrl}/${id}`);
  }

  searchDepartmentsByName(name: string): Observable<Department[]> {
    return this.http.get<Department[]>(`${this.baseUrl}/search?name=${name}`);
  }
}
