import { AfterViewInit, Component, ElementRef, ViewChild } from '@angular/core';
import Chart from 'chart.js/auto';
import { initFlowbite } from 'flowbite';

@Component({
  selector: 'app-dashboard-pie-chart',
  standalone: true,
  imports: [],
  templateUrl: './dashboard-pie-chart.component.html',
  styleUrls: ['./dashboard-pie-chart.component.css'],
})
export class DashboardPieChartComponent implements AfterViewInit {
  @ViewChild('attendanceChart', { static: true }) chartRef!: ElementRef<HTMLCanvasElement>;
  chart!: Chart;

  ngAfterViewInit(): void {
    this.createAttendanceChart();
    setTimeout(() => {
      initFlowbite();
    }, 0);
  }

  createAttendanceChart() {
    const ctx = this.chartRef.nativeElement.getContext('2d');
    if (!ctx) return;

    this.chart = new Chart(ctx, {
      type: 'doughnut',
      data: {
        labels: ['Present', 'Absent'],
        datasets: [
          {
            data: [80, 20],
            backgroundColor: ['#C7D2FE', '#FDE68A'], // soft purple & yellow
            borderWidth: 0,
            // cutout: '75%',
          },
        ],
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: {
            display: true,
            position: 'top',
            labels: {
              usePointStyle: true,
              boxWidth: 8,
              color: '#6B7280', // grey text color
            },
          },
          tooltip: { enabled: false },
        },
      },
    });
  }
}
