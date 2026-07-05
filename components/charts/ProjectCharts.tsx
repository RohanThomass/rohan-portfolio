'use client';

import Plot from './LazyPlot';
import type { Project } from '@/data/projects';

const FONT = { family: 'var(--font-body), sans-serif', color: '#8B98A9', size: 11 };

const baseLayout = {
  paper_bgcolor: 'transparent',
  plot_bgcolor: 'transparent',
  font: FONT,
  margin: { t: 24, r: 20, b: 40, l: 48 },
  autosize: true,
};

const config = { displayModeBar: false, responsive: true };

export function ConfusionMatrixChart({ data }: { data: Project['confusionMatrix'] }) {
  return (
    <Plot
      data={[
        {
          z: data.matrix,
          x: data.labels,
          y: data.labels,
          type: 'heatmap',
          colorscale: [
            [0, 'rgba(34,211,238,0.05)'],
            [1, 'rgba(34,211,238,0.9)'],
          ],
          showscale: false,
          texttemplate: '%{z}',
          textfont: { color: '#E7EDF4', size: 14 },
          hovertemplate: 'Predicted %{x}<br>Actual %{y}<br>Count: %{z}<extra></extra>',
        },
      ]}
      layout={{
        ...baseLayout,
        xaxis: { title: { text: 'Predicted' }, gridcolor: 'rgba(255,255,255,0.06)' },
        yaxis: { title: { text: 'Actual' }, autorange: 'reversed', gridcolor: 'rgba(255,255,255,0.06)' },
        height: 280,
      }}
      config={config}
      style={{ width: '100%', height: '280px' }}
      useResizeHandler
    />
  );
}

export function RocCurveChart({ data }: { data: Project['roc'] }) {
  return (
    <Plot
      data={[
        {
          x: data.fpr,
          y: data.tpr,
          type: 'scatter',
          mode: 'lines',
          fill: 'tozeroy',
          fillcolor: 'rgba(52,211,153,0.12)',
          line: { color: '#34D399', width: 2.5 },
          name: `ROC (AUC ${data.auc.toFixed(2)})`,
        },
        {
          x: [0, 1],
          y: [0, 1],
          type: 'scatter',
          mode: 'lines',
          line: { color: 'rgba(255,255,255,0.25)', width: 1, dash: 'dash' },
          name: 'Random baseline',
        },
      ]}
      layout={{
        ...baseLayout,
        xaxis: { title: { text: 'False Positive Rate' }, gridcolor: 'rgba(255,255,255,0.06)', range: [0, 1] },
        yaxis: { title: { text: 'True Positive Rate' }, gridcolor: 'rgba(255,255,255,0.06)', range: [0, 1] },
        showlegend: true,
        legend: { orientation: 'h', y: -0.25, font: { size: 10, color: '#8B98A9' } },
        height: 280,
      }}
      config={config}
      style={{ width: '100%', height: '280px' }}
      useResizeHandler
    />
  );
}

export function FeatureImportanceChart({
  data,
}: {
  data: Project['featureImportance'];
}) {
  const sorted = [...data].sort((a, b) => a.importance - b.importance);
  return (
    <Plot
      data={[
        {
          x: sorted.map((d) => d.importance),
          y: sorted.map((d) => d.feature),
          type: 'bar',
          orientation: 'h',
          marker: {
            color: sorted.map((_, i) => (i % 2 === 0 ? '#22D3EE' : '#A78BFA')),
          },
          hovertemplate: '%{y}: %{x:.0%}<extra></extra>',
        },
      ]}
      layout={{
        ...baseLayout,
        xaxis: { title: { text: 'Importance' }, tickformat: '.0%', gridcolor: 'rgba(255,255,255,0.06)' },
        yaxis: { automargin: true },
        height: 280,
      }}
      config={config}
      style={{ width: '100%', height: '280px' }}
      useResizeHandler
    />
  );
}

export function ModelComparisonChart({ data }: { data: Project['modelComparison'] }) {
  return (
    <Plot
      data={[
        {
          x: data.map((d) => d.model),
          y: data.map((d) => d.accuracy),
          type: 'bar',
          name: 'Accuracy',
          marker: { color: '#22D3EE' },
        },
        {
          x: data.map((d) => d.model),
          y: data.map((d) => d.f1),
          type: 'bar',
          name: 'F1 Score',
          marker: { color: '#A78BFA' },
        },
      ]}
      layout={{
        ...baseLayout,
        barmode: 'group',
        xaxis: { gridcolor: 'rgba(255,255,255,0.06)' },
        yaxis: { tickformat: '.0%', range: [0, 1], gridcolor: 'rgba(255,255,255,0.06)' },
        showlegend: true,
        legend: { orientation: 'h', y: -0.25, font: { size: 10, color: '#8B98A9' } },
        height: 300,
      }}
      config={config}
      style={{ width: '100%', height: '300px' }}
      useResizeHandler
    />
  );
}
