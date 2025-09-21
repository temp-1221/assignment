import { Component, OnInit } from "@angular/core";
import { Teacher } from "./models/teacher";
import { Department } from "../department/models/department";
import { TeacherService } from "./services/teacher.service";
import { DepartmentService } from "../department/services/department.service";
import { FormBuilder, FormGroup, Validators } from "@angular/forms";

@Component({
  selector: "app-teacher",
  templateUrl: "./teacher.component.html",
  styleUrls: ["./teacher.component.css"],
})
export class TeacherComponent implements OnInit {
  departments!: Department[];
  teachers!: Teacher[];
  searchName!: string;
  newTeacher!: {};
  teacherForm!: FormGroup;
  newTeacherName: string = "";
  newTeacherDepartment: any = null;

  constructor(private fb: FormBuilder, private teacherService: TeacherService, private departmentService: DepartmentService) {}

  ngOnInit(): void {
    this.initializeForm();
    this.getDepartments();
    this.getTeachers();
  }

  initializeForm(): void {
    this.teacherForm = this.fb.group({
      id: [],
      name: ["", Validators.required],
      department: [null, Validators.required],
    });
  }

  getDepartments(): void {
    this.departmentService.getAllDepartments().subscribe((d) => (this.departments = d));
  }

  getTeachers(): void {
    this.teacherService.getAllTeachers().subscribe((t) => (this.teachers = t));
  }

  createTeacher(): void {
    const toCreate: Teacher = {
      id: undefined,
      name: this.newTeacherName,
      department: this.newTeacherDepartment,
    } as any;
    this.teacherService.createTeacher(toCreate).subscribe((created) => {
      this.teachers = [...(this.teachers || []), created];
    });
  }

  editTeacher(teacher: Teacher): void {
    this.teacherForm.patchValue(teacher);
  }

  updateTeacher(): void {
    const toUpdate: Teacher = this.teacherForm.value;
    this.teacherService.updateTeacher(toUpdate.id as number, toUpdate).subscribe((updated) => {
      const idx = this.teachers.findIndex((t) => t.id === updated.id);
      if (idx >= 0) this.teachers[idx] = updated;
    });
  }

  deleteTeacher(id: number): void {
    this.teacherService.deleteTeacher(id).subscribe(() => {
      this.teachers = this.teachers.filter((t) => t.id !== id);
    });
  }

  searchTeacher(): void {
    this.teacherService.searchTeachersByName(this.searchName).subscribe((res) => (this.teachers = res));
  }
}
