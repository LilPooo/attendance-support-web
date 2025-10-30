import { Component, inject, OnInit, signal } from '@angular/core';
import { DashboardStatisticComponent } from "../dashboard-statistic/dashboard-statistic.component";
import { StatisticService } from '../../services/statistic.service';
import { Statistics } from '../../types/statistics';
import { DashboardCalendarComponent } from "../dashboard-calendar/dashboard-calendar.component";
import { DashboardPieChartComponent } from "../dashboard-pie-chart/dashboard-pie-chart.component";
import { BillingComponent } from "../../../billing/pages/billing/billing.component";
import { DashboardNoticeComponent } from "../dashboard-notice/dashboard-notice.component";
import { DashboardResourcesComponent } from "../dashboard-resources/dashboard-resources.component";

@Component({
  selector: 'app-dashboard-intro',
  imports: [DashboardStatisticComponent, DashboardPieChartComponent, BillingComponent, DashboardNoticeComponent, DashboardResourcesComponent],
  templateUrl: './dashboard-intro.component.html',
  styleUrl: './dashboard-intro.component.css'
})
export class DashboardIntroComponent implements OnInit {
  private statisticService = inject(StatisticService);

  statistics = signal<Statistics[]>([]);

  ngOnInit(): void {
    this.statistics.set(this.statisticService.getStatistic());
  }
}
