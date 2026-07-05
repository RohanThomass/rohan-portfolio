'use client';

import dynamic from 'next/dynamic';

const Plot = dynamic(() => import('react-plotly.js'), {
  ssr: false,
  loading: () => (
    <div className="flex h-full min-h-[220px] items-center justify-center font-mono text-xs text-ink-faint">
      Rendering chart…
    </div>
  ),
});

export default Plot;
