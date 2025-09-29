import { useEffect, useRef } from "react";
import { Chart, registerables } from "chart.js";

Chart.register(...registerables);

interface CashFlowChartProps {
  data?: {
    labels: string[];
    inflow: number[];
    outflow: number[];
  };
}

export function CashFlowChart({ data }: CashFlowChartProps) {
  const chartRef = useRef<HTMLCanvasElement>(null);
  const chartInstanceRef = useRef<Chart | null>(null);

  const defaultData = {
    labels: ['هفته ۱', 'هفته ۲', 'هفته ۳', 'هفته ۴'],
    inflow: [45, 52, 48, 61],
    outflow: [38, 42, 35, 45]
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
      type: 'bar',
      data: {
        labels: chartData.labels,
        datasets: [{
          label: 'ورودی نقد',
          data: chartData.inflow,
          backgroundColor: 'hsl(199 84% 48% / 0.8)',
        }, {
          label: 'خروجی نقد',
          data: chartData.outflow,
          backgroundColor: 'hsl(0 84% 60% / 0.8)',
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
      <canvas ref={chartRef} data-testid="cash-flow-chart"></canvas>
    </div>
  );
}
