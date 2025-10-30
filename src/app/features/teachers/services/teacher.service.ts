import { Injectable } from '@angular/core';
import { Teacher } from '../types/teacher';

@Injectable({
  providedIn: 'root'
})
export class TeacherService {
  private teachers: Teacher[] = [];

  addTeacher(teacher: Teacher) {
    this.teachers.push(teacher);
    console.log('Teacher List:', this.teachers);
  }

  getTeachers() {
    return this.teachers;
  }
}
