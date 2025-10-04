// client/src/components/charts/revenue-expense-chart.tsx - نسخه بهبود یافته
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

    if (chartInstanceRef.current) {
      chartInstanceRef.current.destroy();
    }

    const ctx = chartRef.current.getContext('2d');
    if (!ctx) return;

    // Create gradient for revenue
    const revenueGradient = ctx.createLinearGradient(0, 0, 0, 300);
    revenueGradient.addColorStop(0, 'rgba(59, 130, 246, 0.3)');
    revenueGradient.addColorStop(1, 'rgba(59, 130, 246, 0.05)');

    // Create gradient for expenses
    const expensesGradient = ctx.createLinearGradient(0, 0, 0, 300);
    expensesGradient.addColorStop(0, 'rgba(239, 68, 68, 0.3)');
    expensesGradient.addColorStop(1, 'rgba(239, 68, 68, 0.05)');

    chartInstanceRef.current = new Chart(ctx, {
      type: 'line',
      data: {
        labels: chartData.labels,
        datasets: [{
          label: 'درآمد',
          data: chartData.revenue,
          borderColor: 'rgb(59, 130, 246)',
          backgroundColor: revenueGradient,
          tension: 0.4,
          fill: true,
          borderWidth: 3,
          pointBackgroundColor: 'rgb(59, 130, 246)',
          pointBorderColor: '#fff',
          pointBorderWidth: 2,
          pointRadius: 5,
          pointHoverRadius: 7
        }, {
          label: 'هزینه',
          data: chartData.expenses,
          borderColor: 'rgb(239, 68, 68)',
          backgroundColor: expensesGradient,
          tension: 0.4,
          fill: true,
          borderWidth: 3,
          pointBackgroundColor: 'rgb(239, 68, 68)',
          pointBorderColor: '#fff',
          pointBorderWidth: 2,
          pointRadius: 5,
          pointHoverRadius: 7
        }]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        interaction: {
          intersect: false,
          mode: 'index' as const,
        },
        plugins: {
          legend: {
            position: 'top',
            labels: {
              usePointStyle: true,
              padding: 20,
              font: {
                family: 'var(--font-sans)'
              }
            }
          },
          tooltip: {
            backgroundColor: 'rgba(255, 255, 255, 0.95)',
            titleColor: '#1f2937',
            bodyColor: '#4b5563',
            borderColor: '#e5e7eb',
            borderWidth: 1,
            cornerRadius: 8,
            displayColors: true,
            callbacks: {
              label: function(context) {
                let label = context.dataset.label || '';
                if (label) {
                  label += ': ';
                }
                if (context.parsed.y !== null) {
                  label += new Intl.NumberFormat('fa-IR').format(context.parsed.y) + 'M';
                }
                return label;
              }
            }
          }
        },
        scales: {
          x: {
            grid: {
              display: false
            },
            ticks: {
              font: {
                family: 'var(--font-sans)'
              }
            }
          },
          y: {
            beginAtZero: true,
            grid: {
              color: 'rgba(0, 0, 0, 0.1)'
            },
            ticks: {
              font: {
                family: 'var(--font-sans)'
              },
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