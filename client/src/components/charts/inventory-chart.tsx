import { useEffect, useRef } from "react";
import { Chart, registerables } from "chart.js";

Chart.register(...registerables);

interface InventoryChartProps {
  data?: {
    labels: string[];
    inStock: number[];
    lowStock: number[];
    outOfStock: number[];
  };
}

export function InventoryChart({ data }: InventoryChartProps) {
  const chartRef = useRef<HTMLCanvasElement>(null);
  const chartInstanceRef = useRef<Chart | null>(null);

  const defaultData = {
    labels: ['کالای ۱', 'کالای ۲', 'کالای ۳', 'کالای ۴', 'کالای ۵'],
    inStock: [45, 32, 28, 51, 42],
    lowStock: [8, 5, 12, 3, 7],
    outOfStock: [2, 1, 0, 4, 3]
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
          label: 'موجود',
          data: chartData.inStock,
          backgroundColor: 'hsl(147 78% 42% / 0.8)',
        }, {
          label: 'کم موجود',
          data: chartData.lowStock,
          backgroundColor: 'hsl(42 93% 56% / 0.8)',
        }, {
          label: 'ناموجود',
          data: chartData.outOfStock,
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
          x: {
            stacked: true,
          },
          y: {
            stacked: true,
            beginAtZero: true,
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
      <canvas ref={chartRef} data-testid="inventory-chart"></canvas>
    </div>
  );
}
