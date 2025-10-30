import { Component, EventEmitter, inject, Input, Output, signal } from '@angular/core';
import { Assignment } from '../../types/assignments';
import { Router } from '@angular/router';
import { ConfirmModalComponent } from '../../../../core/components/confirm-modal/confirm-modal.component';
import { AssignmentService } from '../../services/assignment.service';
import { Messages } from '../../types/messages';

@Component({
  selector: 'app-dashboard-table',
  imports: [ConfirmModalComponent],
  templateUrl: './dashboard-table.component.html',
  styleUrl: './dashboard-table.component.css'
})
export class DashboardTableComponent {
  @Input() assignments: Assignment[] = [];
  @Output() assignmentsChanged = new EventEmitter<void>();

  messages: Messages[] = [
    {
      icons: "icons/person1.svg",
      name: "Jane Cooper",
      lastMessage: "Don't forget the lab representationDon't forget the lab representationDon't forget the lab representationDon't forget the lab representationDon't forget the lab representationDon't forget the lab representation"
    },

    {
      icons: "icons/person2.svg",
      name: "Kristin Waston",
      lastMessage: "Do we have maths test?"
    },
    {
      icons: "icons/person3.svg",
      name: "Jel",
      lastMessage: "Wud?"
    },
    {
      icons: "icons/person4.svg",
      name: "Brooklyn Sim",
      lastMessage: "Did Sanchi gave any kind of butter ?"
    },
    {
      icons: "icons/person5.svg",
      name: "Darrel",
      lastMessage: "Can we go for a movie theater ?"
    },
  ];

  private router = inject(Router);
  private assignmentService = inject(AssignmentService);
  showConfirm = signal(false);

  selectedAssignment = signal<Assignment | null>(null);

  onEdit(assignment: Assignment) {
    this.router.navigate(['/assignments', assignment.id]);
  }

  onDelete(assignment: Assignment) {
    this.selectedAssignment.set(assignment);
    this.showConfirm.set(true);
  }

  cancelDelete() {
    this.showConfirm.set(false);
  }

  confirmDelete() {
    const assignment = this.selectedAssignment();
    console.log("hehheheh");
    this.showConfirm.set(false);

    if (assignment) {
      this.assignmentService.deleteAssignment(assignment.id);
      this.assignmentsChanged.emit();

    }
  }
}
