import { Injectable } from '@angular/core';
import { Assignment } from '../types/assignments';

@Injectable({
  providedIn: 'root'
})
export class AssignmentService {
  private assignments: Assignment[] = [
    {
      id: crypto.randomUUID(),
      task: 'Read Chapters 1-3',
      subject: 'English',
      dueDate: '12 May 2024',
      status: 'In Progress'
    },
    {
      id: crypto.randomUUID(),
      task: 'Complete Problem Set #5',
      subject: 'Maths',
      dueDate: '12 May 2024',
      status: 'Not Started'
    },
    {
      id: crypto.randomUUID(),
      task: 'Write Lab Report on Acid-Base Titration',
      subject: 'Physics',
      dueDate: '12 May 2024',
      status: 'In Progress'
    },
    {
      id: crypto.randomUUID(),
      task: 'Prepare for Oral Presentation',
      subject: 'Chemistry',
      dueDate: '12 May 2024',
      status: 'In Progress'
    },
    {
      id: crypto.randomUUID(),
      task: 'Create Art Piece for Final Project',
      subject: 'English',
      dueDate: '12 May 2024',
      status: 'Completed'
    },
    {
      id: crypto.randomUUID(),
      task: 'Write Research Paper on Climate Change',
      subject: 'EVS',
      dueDate: '12 May 2024',
      status: 'In Progress'
    },
    {
      id: crypto.randomUUID(),
      task: 'Complete Math Quiz on Algebra',
      subject: 'Math',
      dueDate: '12 May 2024',
      status: 'Completed'
    },
    {
      id: crypto.randomUUID(),
      task: 'Prepare for History Class Debate',
      subject: 'History',
      dueDate: '12 May 2024',
      status: 'Not Started'
    },
    {
      id: crypto.randomUUID(),
      task: 'Submit Final Design for Architecture Project',
      subject: 'Architecture',
      dueDate: '12 May 2024',
      status: 'In Progress'
    }
  ];

  constructor() { }

  getAssignments(): Assignment[] {
    return this.assignments;
  }

  deleteAssignment(id: string) {
    console.log("Delete assignment with id is: " + id);
    this.assignments = this.assignments.filter(a => a.id != id);
  }
}
