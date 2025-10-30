import { Component, inject, OnInit, signal } from '@angular/core';
import { DashboardCalendarComponent } from "../../components/dashboard-calendar/dashboard-calendar.component";
import { DashboardIntroComponent } from "../../components/dashboard-intro/dashboard-intro.component";
import { DashboardTableComponent } from "../../components/dashboard-table/dashboard-table.component";
import { Assignment } from '../../types/assignments';
import { AssignmentService } from '../../services/assignment.service';

@Component({
  selector: 'app-dashboard',
  imports: [DashboardIntroComponent, DashboardTableComponent],
  templateUrl: './dashboard.component.html',
  styleUrl: './dashboard.component.css'
})
export class DashboardComponent implements OnInit {

  assignments = signal<Assignment[]>([]);
  private assigmentService = inject(AssignmentService);
  ngOnInit(): void {
    this.assignments.set(this.assigmentService.getAssignments());
  }

  reloadAssignments() {
    this.assignments.set(this.assigmentService.getAssignments());
  }
}
