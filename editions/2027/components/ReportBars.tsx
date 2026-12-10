import type { ReactNode } from 'react';
import { T, type L } from './T';

/** A titled list of counts drawn as bars, longest first in the data. Used by the 2026 report and the sponsors page. */
export function ReportBars({ title, items, max }: { title: ReactNode; items: readonly { label: L; value: number }[]; max: number }) {
  return (
    <div className="report-bars">
      <h3 className="h3">{title}</h3>
      <ul>
        {items.map((item) => (
          <li key={item.label.en}>
            <div className="report-bars__meta"><span><T v={item.label} /></span><span className="mono">{item.value}</span></div>
            <span className="report-bars__track" aria-hidden="true">
              <span style={{ width: `${(item.value / max) * 100}%` }} />
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}
