import { useEffect, useRef } from "react";
import { Chart, registerables } from "chart.js";

Chart.register(...registerables);

interface FinancialChartProps {
  data: {
    labels: string[];
    datasets: {
      label: string;
      data: number[];
      backgroundColor?: string;
      borderColor?: string;
      type?: 'line' | 'bar';
    }[];
  };
  type?: 'line' | 'bar' | 'pie' | 'doughnut';
  options?: any;
}

export function FinancialChart({ data, type = 'line', options = {} }: FinancialChartProps) {
  const chartRef = useRef<HTMLCanvasElement>(null);
  const chartInstanceRef = useRef<Chart | null>(null);

  useEffect(() => {
    if (!chartRef.current) return;

    // Destroy existing chart
    if (chartInstanceRef.current) {
      chartInstanceRef.current.destroy();
    }

    const ctx = chartRef.current.getContext('2d');
    if (!ctx) return;

    const defaultOptions = {
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: {
          position: 'top' as const,
        }
      },
      scales: type !== 'pie' && type !== 'doughnut' ? {
        y: {
          beginAtZero: true,
        }
      } : undefined,
      ...options
    };

    chartInstanceRef.current = new Chart(ctx, {
      type: type,
      data: data,
      options: defaultOptions
    });

    return () => {
      if (chartInstanceRef.current) {
        chartInstanceRef.current.destroy();
      }
    };
  }, [data, type, options]);

  return (
    <div className="chart-container relative h-[300px]">
      <canvas ref={chartRef} data-testid="financial-chart"></canvas>
    </div>
  );
}
