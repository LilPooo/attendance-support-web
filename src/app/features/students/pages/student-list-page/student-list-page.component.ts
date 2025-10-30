import { Component, inject, OnInit, signal } from '@angular/core';
import { Student } from '../../types/student';
import { StudentService } from '../../services/student.service';
import { StudentSearchComponent } from "../../components/student-search/student-search.component";
import { StudentTableComponent } from "../../components/student-table/student-table.component";
import { Router } from '@angular/router';
import { ConfirmModalComponent } from "../../../../core/components/confirm-modal/confirm-modal.component";

@Component({
  selector: 'app-students',
  imports: [StudentSearchComponent, StudentTableComponent, ConfirmModalComponent],
  templateUrl: './student-list-page.component.html',
  styleUrl: './student-list-page.component.css'
})
export class StudentsComponent implements OnInit {
  items = [
    {
      id: 'all-classes',
      label: 'All Classes'
    },
    {
      id: 'grade-10',
      label: 'Grade 10'
    },
    {
      id: 'grade-11',
      label: 'Grade 11'
    },
    {
      id: 'grade-12',
      label: 'Grade 12'
    },
  ];
  students = signal<Student[]>([]);

  private studentService = inject(StudentService);
  private router = inject(Router);

  ngOnInit(): void {
    this.students.set(this.studentService.getStudents());
  }

  selectedStudent = signal<Student | null>(null);
  showConfirm = signal(false);

  onEdit(student: Student) {
    console.log("in edit studentttt")
    this.router.navigate(['/students', student.rollNum]);
  }

  onDelete(student: Student) {
    this.selectedStudent.set(student);
    this.showConfirm.set(true);
  }

  confirmDelete() {
    const student = this.selectedStudent();
    if (student) {
      this.studentService.deleteStudent(student.rollNum);
      this.students.set(this.studentService.getStudents());
    }
    this.showConfirm.set(false);
  }

  cancelDelete() {
    this.showConfirm.set(false);
  }

}
