import { Component, inject, OnInit, signal } from '@angular/core';
import { Assignment } from '../../types/assignments';
import { AssignmentService } from '../../services/assignment.service';
import { ActivatedRoute, Router } from '@angular/router';
import { CustomAlertComponent } from '../../../../core/components/custom-alert/custom-alert.component';

@Component({
  selector: 'app-assignment-detail-page',
  imports: [CustomAlertComponent],
  templateUrl: './assignment-detail-page.component.html',
  styleUrl: './assignment-detail-page.component.css'
})
export class AssignmentDetailPageComponent implements OnInit {

  assignment = signal<Assignment | null>(null);
  private assignmentService = inject(AssignmentService);
  private route = inject(ActivatedRoute);
  private router = inject(Router);
  ngOnInit(): void {
    const id = this.route.snapshot.paramMap.get('id')
    console.log("id = " + id)
    if (id) {
      const found = this.assignmentService.getAssignments().find(s => s.id === id);
      if (found) {
        this.assignment.set({ ...found });
      }

    }
  }

  // signal-based form values
  form = signal({
    task: '',
    subject: '',
    dueDate: '',
    status: '',
    id: ''
  });

  showAlert = signal(false);
  alertMessage = signal('');
  alertType = signal<'success' | 'error' | 'info'>('info');

  ngAfterViewInit() {
    const a = this.assignment();
    if (a) {
      this.form.set({
        task: a.task,
        subject: a.subject,
        dueDate: a.dueDate,
        status: a.status,
        id: a.id
      });
    }
  }

  onInputChange(field: string, value: string) {
    this.form.update(f => ({ ...f, [field]: value }));
  }

  onCancel() {
    this.router.navigate(['/dashboard']);
  }
  showSuccess(msg: string) {
    this.alertMessage.set(msg);
    this.alertType.set('success');
    this.showAlert.set(true);
  }

  onSave() {
    console.log('Updated student data:', this.form());
    this.showSuccess('Assignment saved successfully!');
    setTimeout(() => {
      this.showAlert.set(false);
      this.router.navigate(['/dashboard']);
    }, 1500);

  }
}
