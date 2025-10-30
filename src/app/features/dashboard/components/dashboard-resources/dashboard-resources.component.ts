import { Component } from '@angular/core';

@Component({
  selector: 'app-dashboard-resources',
  imports: [],
  templateUrl: './dashboard-resources.component.html',
  styleUrl: './dashboard-resources.component.css'
})
export class DashboardResourcesComponent {
  items = [
    {
      icon: 'icons/books.svg',
      label: 'Books',
    },
    {
      icon: 'icons/videos.svg',
      label: 'Videos',
    },
    {
      icon: 'icons/paper.svg',
      label: 'Papers',
    },

  ]
}
