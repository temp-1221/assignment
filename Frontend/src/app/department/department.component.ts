import { Component, OnInit } from "@angular/core";
import { Department } from "./models/department";
import { Student } from "../student/models/student";
import { Teacher } from "../teacher/models/teacher";
import { FormGroup } from "@angular/forms";
import { DepartmentService } from "./services/department.service";

@Component({
  selector: "app-department",
  templateUrl: "./department.component.html",
  styleUrls: ["./department.component.css"],
})
export class DepartmentComponent implements OnInit {
  departments!: Department[];
  selectedDepartment!: Department | null;
  students!: Student[];
  teachers!: Teacher[];
  searchName!: string;
  newDepartment!: any;
  editForm!: FormGroup;

  constructor(private departmentService: DepartmentService) {}

  ngOnInit(): void {
    this.newDepartment = { name: "" };
    this.getDepartments();
  }

  loadDepartments(): void {
    this.getDepartments();
  }

  getDepartments(): void {
    this.departmentService.getAllDepartments().subscribe((d) => (this.departments = d));
  }

  viewDepartment(): void {
    // write your logic here
  }

  listStudents(): void {
    // write your logic here
  }

  saveDepartment(): void {
    if (this.newDepartment && this.newDepartment.id) {
      this.departmentService
        .updateDepartment(this.newDepartment.id, this.newDepartment)
        .subscribe((dep) => {
          const idx = this.departments.findIndex((d) => d.id === dep.id);
          if (idx >= 0) this.departments[idx] = dep;
        });
    } else {
      this.departmentService.createDepartment(this.newDepartment).subscribe((dep) => {
        this.departments = [...(this.departments || []), dep];
      });
    }
  }

  listTeachers(): void {
    // write your logic here
  }

  editDepartment(department: Department): void {
    this.newDepartment = { ...department };
  }

  deleteDepartment(id: number): void {
    this.departmentService.deleteDepartment(id).subscribe(() => {
      this.departments = this.departments.filter((d) => d.id !== id);
    });
  }

  searchDepartment(): void {
    this.departmentService.searchDepartmentsByName(this.searchName).subscribe((res) => {
      this.departments = res;
    });
  }
  
  

  clearForm(): void {
    this.newDepartment = { name: "" };
  }

  clearSearch(): void {
    // write your logic here
  }

  getDepartmentById(departmentId: number): void {
    this.departmentService.getDepartmentById(departmentId).subscribe((d) => {
      this.selectedDepartment = d;
    });
  }
}
