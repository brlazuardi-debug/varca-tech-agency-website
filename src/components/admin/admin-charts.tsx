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

// Read actual theme tokens from the .admin-shell CSS vars at render time.
function themeTokens() {
  const el = document.querySelector(".admin-shell");
  if (!el) return TOKENS;
  const cs = getComputedStyle(el);
  const v = (name: string, fallback: string) =>
    cs.getPropertyValue(name).trim() || fallback;
  return {
    primary: v("--adm-primary", TOKENS.primary),
    primarySoft: v("--adm-primary", TOKENS.primary) + "22",
    success: v("--adm-success", TOKENS.success),
    danger: v("--adm-danger", TOKENS.danger),
    purple: v("--adm-purple", TOKENS.purple),
    info: v("--adm-info", TOKENS.info),
    border: v("--adm-border", TOKENS.border),
    textMuted: v("--adm-t-muted", TOKENS.textMuted),
  };
}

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
    const render = () => {
      if (!ref.current) return;
      const t = themeTokens();
      return new ChartJS(ref.current, {
        type: "line",
        data: {
          labels,
          datasets: [
            {
              label: "Inquiries",
              data: values,
              borderColor: t.primary,
              backgroundColor: t.primarySoft,
              fill: true,
              tension: 0.35,
              pointRadius: 3,
              pointBackgroundColor: t.primary,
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
              border: { color: t.border },
              ticks: { color: t.textMuted, font: { size: 11 } },
            },
            y: {
              grid: { color: t.border },
              border: { display: false },
              ticks: {
                color: t.textMuted,
                font: { size: 11 },
                precision: 0,
              },
            },
          },
        },
      });
    };

    let chart = render();
    if (!chart) return;
    // Re-render when theme toggles (html[class] switches .dark)
    const observer = new MutationObserver(() => {
      chart?.destroy();
      chart = render() ?? undefined;
    });
    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["class"],
    });
    return () => {
      observer.disconnect();
      chart?.destroy();
    };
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
    const render = () => {
      if (!ref.current) return;
      const t = themeTokens();
      return new ChartJS(ref.current, {
        type: "doughnut",
        data: {
          labels,
          datasets: [
            {
              data: values,
              backgroundColor: [
                t.primary,
                t.success,
                t.purple,
                t.info,
                t.danger,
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
                color: t.textMuted,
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
    };

    let chart = render();
    if (!chart) return;
    const observer = new MutationObserver(() => {
      chart?.destroy();
      chart = render() ?? undefined;
    });
    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["class"],
    });
    return () => {
      observer.disconnect();
      chart?.destroy();
    };
  }, [labels, values]);

  return <canvas ref={ref} />;
}
