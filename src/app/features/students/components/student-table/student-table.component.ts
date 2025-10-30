import { Component, EventEmitter, inject, Input, Output, signal } from '@angular/core';
import { Student } from '../../types/student';
import { Router } from '@angular/router';
import { ConfirmModalComponent } from '../../../../core/components/confirm-modal/confirm-modal.component';

@Component({
  selector: 'app-student-table',
  imports: [],
  templateUrl: './student-table.component.html',
  styleUrl: './student-table.component.css'
})
export class StudentTableComponent {
  @Input() students: Student[] = [];
  private router = inject(Router);


  @Output() edit = new EventEmitter<Student>();
  @Output() delete = new EventEmitter<Student>();

  onEdit(student: Student) {
    console.log("On edit from student table component")
    this.router.navigate(['/students', student.rollNum]);
  }


  onDelete(student: Student) {
    this.delete.emit(student);
  }
}
