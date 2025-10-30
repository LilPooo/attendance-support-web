import { Component, inject, Input, OnInit, signal } from '@angular/core';
import { Statistics } from '../../types/statistics';
import { StatisticService } from '../../services/statistic.service';

@Component({
  selector: 'app-dashboard-statistic',
  imports: [],
  templateUrl: './dashboard-statistic.component.html',
  styleUrl: './dashboard-statistic.component.css'
})
export class DashboardStatisticComponent {
  @Input() statistics: Statistics[] = [];
}
