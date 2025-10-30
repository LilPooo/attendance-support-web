import { Component, OnInit, inject, signal } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { StudentService } from '../../services/student.service';
import { Student } from '../../types/student';
import { CustomAlertComponent } from "../../../../core/components/custom-alert/custom-alert.component";

@Component({
  selector: 'app-student-detail-page',
  standalone: true,
  templateUrl: './student-detail-page.component.html',
  styleUrl: './student-detail-page.component.css',
  imports: [CustomAlertComponent],
})
export class StudentDetailPageComponent implements OnInit {
  private route = inject(ActivatedRoute);
  private router = inject(Router);
  private studentService = inject(StudentService);

  student = signal<Student | null>(null);


  ngOnInit(): void {
    const rollNum = this.route.snapshot.paramMap.get('rollNum');
    if (rollNum) {
      const found = this.studentService.getStudents().find(s => s.rollNum === rollNum);
      if (found) this.student.set({ ...found });
    }
  }

  // signal-based form values
  form = signal({
    name: '',
    class: '',
    location: '',
    contact: '',
  });

  ngAfterViewInit() {
    const s = this.student();
    if (s) {
      this.form.set({
        name: s.name,
        class: s.class,
        location: s.location,
        contact: s.contact,
      });
    }
  }

  onInputChange(field: string, value: string) {
    this.form.update(f => ({ ...f, [field]: value }));
  }

  onSave() {
    console.log('Updated student data:', this.form());
    this.showSuccess('Student saved successfully!');
    setTimeout(() => {
      this.showAlert.set(false);
      this.router.navigate(['/students-classes']);
    }, 1500);

  }

  showAlert = signal(false);
  alertMessage = signal('');
  alertType = signal<'success' | 'error' | 'info'>('info');

  showSuccess(msg: string) {
    this.alertMessage.set(msg);
    this.alertType.set('success');
    this.showAlert.set(true);
  }


  onCancel() {
    this.router.navigate(['/students-classes']);
  }
}
