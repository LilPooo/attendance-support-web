import { Component } from '@angular/core';
import { AddTeacherComponent } from "./components/add-teacher/add-teacher.component";

@Component({
  selector: 'app-teachers',
  imports: [AddTeacherComponent],
  templateUrl: './teachers.component.html',
  styleUrl: './teachers.component.css'
})
export class TeachersComponent {

}
