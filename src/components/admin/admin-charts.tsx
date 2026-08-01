"use client";

import { useEffect, useRef } from "react";
import {
  ArcElement,
  CategoryScale,
  Chart as ChartJS,
  DoughnutController,
  Filler,
  Legend,
  LinearScale,
  LineController,
  LineElement,
  PointElement,
  Tooltip,
} from "chart.js";

ChartJS.register(
  ArcElement,
  CategoryScale,
  DoughnutController,
  Filler,
  Legend,
  LinearScale,
  LineController,
  LineElement,
  PointElement,
  Tooltip
);

ChartJS.defaults.font.family =
  "'Plus Jakarta Sans', system-ui, sans-serif";

const TOKENS = {
  primary: "#2563eb",
  primarySoft: "#2563eb22",
  success: "#10b981",
  danger: "#ef4444",
  purple: "#8b5cf6",
  info: "#0ea5e9",
  border: "#e4e8ef",
  textMuted: "#64748b",
};

export function AdminLineChart({
  labels,
  values,
}: {
  labels: string[];
  values: number[];
}) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    if (!ref.current) return;
    const chart = new ChartJS(ref.current, {
      type: "line",
      data: {
        labels,
        datasets: [
          {
            label: "Inquiries",
            data: values,
            borderColor: TOKENS.primary,
            backgroundColor: TOKENS.primarySoft,
            fill: true,
            tension: 0.35,
            pointRadius: 3,
            pointBackgroundColor: TOKENS.primary,
            borderWidth: 2,
          },
        ],
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: { display: false },
          tooltip: {
            backgroundColor: "#1e293b",
            titleFont: { weight: 600 },
            bodyFont: { size: 12 },
            padding: 10,
            cornerRadius: 8,
          },
        },
        scales: {
          x: {
            grid: { display: false },
            border: { color: TOKENS.border },
            ticks: { color: TOKENS.textMuted, font: { size: 11 } },
          },
          y: {
            grid: { color: TOKENS.border },
            border: { display: false },
            ticks: {
              color: TOKENS.textMuted,
              font: { size: 11 },
              precision: 0,
            },
          },
        },
      },
    });
    return () => chart.destroy();
  }, [labels, values]);

  return <canvas ref={ref} />;
}

export function AdminDoughnutChart({
  labels,
  values,
}: {
  labels: string[];
  values: number[];
}) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    if (!ref.current) return;
    const chart = new ChartJS(ref.current, {
      type: "doughnut",
      data: {
        labels,
        datasets: [
          {
            data: values,
            backgroundColor: [
              TOKENS.primary,
              TOKENS.success,
              TOKENS.purple,
              TOKENS.info,
              TOKENS.danger,
            ],
            borderWidth: 0,
            hoverOffset: 6,
          },
        ],
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        cutout: "68%",
        plugins: {
          legend: {
            position: "bottom",
            labels: {
              color: TOKENS.textMuted,
              font: { size: 11 },
              boxWidth: 10,
              boxHeight: 10,
              padding: 12,
            },
          },
          tooltip: {
            backgroundColor: "#1e293b",
            bodyFont: { size: 12 },
            padding: 10,
            cornerRadius: 8,
          },
        },
      },
    });
    return () => chart.destroy();
  }, [labels, values]);

  return <canvas ref={ref} />;
}
