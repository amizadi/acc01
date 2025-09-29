import { useEffect, useRef } from "react";
import { Chart, registerables } from "chart.js";

Chart.register(...registerables);

interface RevenueExpenseChartProps {
  data?: {
    labels: string[];
    revenue: number[];
    expenses: number[];
  };
}

export function RevenueExpenseChart({ data }: RevenueExpenseChartProps) {
  const chartRef = useRef<HTMLCanvasElement>(null);
  const chartInstanceRef = useRef<Chart | null>(null);

  const defaultData = {
    labels: ['فروردین', 'اردیبهشت', 'خرداد', 'تیر', 'مرداد', 'شهریور'],
    revenue: [220, 250, 280, 240, 290, 320],
    expenses: [180, 200, 190, 210, 185, 195]
  };

  const chartData = data || defaultData;

  useEffect(() => {
    if (!chartRef.current) return;

    // Destroy existing chart
    if (chartInstanceRef.current) {
      chartInstanceRef.current.destroy();
    }

    const ctx = chartRef.current.getContext('2d');
    if (!ctx) return;

    chartInstanceRef.current = new Chart(ctx, {
      type: 'line',
      data: {
        labels: chartData.labels,
        datasets: [{
          label: 'درآمد',
          data: chartData.revenue,
          borderColor: 'hsl(214 84% 38%)',
          backgroundColor: 'hsl(214 84% 38% / 0.1)',
          tension: 0.4,
          fill: true
        }, {
          label: 'هزینه',
          data: chartData.expenses,
          borderColor: 'hsl(0 84% 60%)',
          backgroundColor: 'hsl(0 84% 60% / 0.1)',
          tension: 0.4,
          fill: true
        }]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: {
            position: 'top',
          }
        },
        scales: {
          y: {
            beginAtZero: true,
            ticks: {
              callback: function(value) {
                return value + 'M';
              }
            }
          }
        }
      }
    });

    return () => {
      if (chartInstanceRef.current) {
        chartInstanceRef.current.destroy();
      }
    };
  }, [chartData]);

  return (
    <div className="chart-container relative h-[300px]">
      <canvas ref={chartRef} data-testid="revenue-expense-chart"></canvas>
    </div>
  );
}
