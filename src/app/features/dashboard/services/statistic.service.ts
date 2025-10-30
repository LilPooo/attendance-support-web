import { Injectable } from '@angular/core';
import { Statistics } from '../types/statistics';

@Injectable({
  providedIn: 'root'
})
export class StatisticService {
  private statistic: Statistics[] = [
    {
      label: "Atendance",
      icons: "icons/attendance.svg",
      number: "80%"
    },
    {
      label: "Task Completed",
      icons: "icons/task-completed.svg",
      number: "258+"
    },
    {
      label: "Task in Progress",
      icons: "icons/task-in-progress.svg",
      number: "64%"
    },
    {
      label: "Reward Points",
      icons: "icons/reward-points.svg",
      number: "245"
    },
  ];
  getStatistic(): Statistics[] {
    return this.statistic;
  }
}
