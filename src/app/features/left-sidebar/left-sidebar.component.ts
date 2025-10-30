import { CommonModule } from '@angular/common';
import { Component, input, output } from '@angular/core';
import { RouterLink, RouterModule } from "@angular/router";

@Component({
  selector: 'app-left-sidebar',
  imports: [RouterLink, RouterModule, CommonModule],
  templateUrl: './left-sidebar.component.html',
  styleUrl: './left-sidebar.component.css'
})
export class LeftSidebarComponent {
  isLeftSidebarCollapsed = input.required<boolean>();
  changeIsLeftSidebarCollapsed = output<boolean>();

  items = [
    {
      routeLink: 'dashboard',
      icon: 'icons/chart.svg',
      label: 'Dashboard',
    },
    {
      routeLink: 'teacher',
      icon: 'icons/teacher-2.svg',
      label: 'Teachers',
    },
    {
      routeLink: 'students-classes',
      icon: 'icons/student.svg',
      label: 'Students/ Classes',
    },
    {
      routeLink: 'billing',
      icon: 'icons/bank.svg',
      label: 'Billing',
    },

    {
      routeLink: 'settings',
      icon: 'icons/setting-2.svg',
      label: 'Settings and Profile',
    },
    // {
    //   routeLink: 'exams',
    //   icon: 'icons/chart-square.svg',
    //   label: 'Exams',
    // },
  ];

  toggleCollapse(): void {
    this.changeIsLeftSidebarCollapsed.emit(!this.isLeftSidebarCollapsed())
  }
  closeSidenav(): void {
    this.changeIsLeftSidebarCollapsed.emit(true);

  }

}
