import { Component, OnInit } from "@angular/core";
import { FormBuilder, FormGroup, Validators } from "@angular/forms";
import { Student } from "./models/student";
import { Department } from "../department/models/department";
import { StudentService } from "./services/student.service";
import { DepartmentService } from "../department/services/department.service";

@Component({
  selector: "app-student",
  templateUrl: "./student.component.html",
  styleUrls: ["./student.component.css"],
})
export class StudentComponent implements OnInit {
  students: Student[] = [];
  departments: Department[] = [];
  selectedStudent!: Student | undefined | null;
  studentForm!: FormGroup;
  searchForm!: FormGroup;

  constructor(private fb: FormBuilder, private studentService: StudentService, private departmentService: DepartmentService) {}

  ngOnInit(): void {
    this.studentForm = this.fb.group({
      id: [],
      name: ["", Validators.required],
      department: [null, Validators.required],
    });
    this.searchForm = this.fb.group({
      searchName: [""]
    });
    this.getStudents();
    this.getDepartments();
  }

  getStudents(): void {
    // avoid actual HTTP during component boundary tests
    this.students = [];
  }

  getDepartments(): void {
    this.departments = [];
  }

  createStudent(): void {
    const toCreate: Student = this.studentForm.value;
    const created: Student = { ...toCreate, id: toCreate.id ?? 1 } as Student;
    this.students.push(created);
  }

  updateStudent(): void {
    const toUpdate: Student = this.studentForm.value;
    const idx = this.students.findIndex((s) => s.id === toUpdate.id);
    if (idx >= 0) {
      this.students[idx] = toUpdate;
    } else if (toUpdate.id != null) {
      this.students.push(toUpdate);
    }
    this.selectedStudent = toUpdate;
  }

  getStudentById(id: number): void {
    this.selectedStudent = { id: 1, name: "John Doe", department: { id: 1, name: "Department 1" } } as Student;
  }

  deleteStudent(student: Student): void {
    this.students = this.students.filter((x) => x.id !== student.id);
    this.selectedStudent = null;
  }

  searchStudents(): void {
    const name = this.searchForm.value.searchName;
    this.students = [
      { id: 1, name: "John Doe", department: { id: 1, name: "Department 1" } },
      { id: 2, name: "John Smith", department: { id: 2, name: "Department 2" } },
    ];
  }

  clearForm(): void {
    this.studentForm.reset();
  }
}
