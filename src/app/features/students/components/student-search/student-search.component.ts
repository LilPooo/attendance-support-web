import { Component, EventEmitter, Output } from '@angular/core';

@Component({
  selector: 'app-student-search',
  imports: [],
  templateUrl: './student-search.component.html',
  styleUrl: './student-search.component.css'
})
export class StudentSearchComponent {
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

  @Output() search = new EventEmitter<string>();
  @Output() filter = new EventEmitter<string>();

  onSearch(value: string) {
    this.search.emit(value);
    console.log("value after hit on search is: " + value);
  }

  onFilterChange(value: string) {
    this.filter.emit(value);
    console.log("value after hit on filter change is: " + value);

  }
}
