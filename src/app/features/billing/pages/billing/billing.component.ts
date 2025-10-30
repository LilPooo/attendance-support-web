import { Component, ElementRef, OnInit, ViewChild } from '@angular/core';
import Chart from 'chart.js/auto';

@Component({
  selector: 'app-billing',
  standalone: true,
  imports: [],
  templateUrl: './billing.component.html',
  styleUrls: ['./billing.component.css'],
})
export class BillingComponent implements OnInit {
  @ViewChild('areaChart', { static: true }) areaChartRef!: ElementRef;
  chart!: Chart;

  ngOnInit(): void {
    this.createAreaChart();
  }

  createAreaChart() {
    const ctx = this.areaChartRef.nativeElement.getContext('2d');

    this.chart = new Chart(ctx, {
      type: 'line',
      data: {
        labels: [
          '01 February',
          '02 February',
          '03 February',
          '04 February',
          '05 February',
          '06 February',
          '07 February',
        ],
        datasets: [
          {
            label: 'New users',
            data: [6500, 6418, 6456, 6526, 6356, 6456],
            borderColor: '#1A56DB',
            backgroundColor: (context) => {
              const ctx = context.chart.ctx;
              const gradient = ctx.createLinearGradient(0, 0, 0, 180);
              gradient.addColorStop(0, 'rgba(28, 100, 242, 0.55)');
              gradient.addColorStop(1, 'rgba(28, 100, 242, 0)');
              return gradient;
            },
            fill: true,
            tension: 0.4,
            borderWidth: 4,
          },
        ],
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: { display: false },
          tooltip: { enabled: true },
        },
        scales: {
          x: {
            display: false,
          },
          y: {
            display: false,
          },
        },
      },
    });
  }
}
