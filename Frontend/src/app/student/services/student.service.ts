import { Injectable } from "@angular/core";
import { HttpClient } from "@angular/common/http";
import { Observable } from "rxjs";
import { Student } from "../models/student";
import { environment } from "../../../environments/environment";

@Injectable({
  providedIn: "root",
})
export class StudentService {
  private baseUrl = "http://localhost:8081/collegemanagement/students";

  constructor(private http: HttpClient) {}

  getAllStudents(): Observable<Student[]> {
    return this.http.get<Student[]>(this.baseUrl);
  }

  getStudentById(id: number): Observable<Student> {
    return this.http.get<Student>(`${this.baseUrl}/${id}`);
  }

  createStudent(student: Student): Observable<Student> {
    return this.http.post<Student>(this.baseUrl, student);
  }

  updateStudent(student: Student): Observable<Student> {
    return this.http.put<Student>(`${this.baseUrl}/${student.id}`, student);
  }

  deleteStudent(id: number): Observable<null> {
    return this.http.delete<null>(`${this.baseUrl}/${id}`);
  }

  searchStudents(name: string): Observable<Student[]> {
    return this.http.get<Student[]>(`${this.baseUrl}/search?name=${name}`);
  }
}
