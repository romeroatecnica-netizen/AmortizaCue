import { useMemo, useState } from 'react';
import type { ChartYearPoint } from '../utils/amortizaEngine';

interface AmortizaChartProps {
  points: ChartYearPoint[];
  heading: string;
  balanceTabLabel: string;
  interestTabLabel: string;
  baseLabel: string;
  lowerLabel: string;
  shorterLabel: string;
  yearLabel: string;
  formatMoney: (value: number, compact?: boolean) => string;
}

export function AmortizaChart({
  points,
  heading,
  balanceTabLabel,
  interestTabLabel,
  baseLabel,
  lowerLabel,
  shorterLabel,
  yearLabel,
  formatMoney,
}: AmortizaChartProps) {
  const [metric, setMetric] = useState<'balance' | 'interest'>('balance');
  const [hoverIndex, setHoverIndex] = useState<number | null>(null);

  const width = 720;
  const height = 276;
  const padLeft = 68;
  const padRight = 20;
  const padTop = 20;
  const padBottom = 34;
  const plotW = width - padLeft - padRight;
  const plotH = height - padTop - padBottom;

  const { maxY, maxYear, basePath, lowerPath, shorterPath, shorterAreaPath, yTicks, xTicks } =
    useMemo(() => {
      const safePoints = points.length > 0 ? points : [
        {
          year: 0,
          baseBalance: 0,
          lowerPaymentBalance: 0,
          shorterTermBalance: 0,
          baseCumulativeInterest: 0,
          lowerPaymentCumulativeInterest: 0,
          shorterTermCumulativeInterest: 0,
        },
      ];

      const maxYr = Math.max(1, safePoints[safePoints.length - 1].year);
      let rawMax = 0;
      for (const pt of safePoints) {
        if (metric === 'balance') {
          rawMax = Math.max(rawMax, pt.baseBalance, pt.lowerPaymentBalance, pt.shorterTermBalance);
        } else {
          rawMax = Math.max(
            rawMax,
            pt.baseCumulativeInterest,
            pt.lowerPaymentCumulativeInterest,
            pt.shorterTermCumulativeInterest,
          );
        }
      }
      const mY = rawMax > 0 ? rawMax * 1.06 : 1000;

      const xFor = (yr: number) => padLeft + (yr / maxYr) * plotW;
      const yFor = (val: number) => padTop + plotH - (val / mY) * plotH;

      const toPath = (selector: (pt: ChartYearPoint) => number) =>
        safePoints
          .map((pt, idx) => `${idx === 0 ? 'M' : 'L'} ${xFor(pt.year).toFixed(1)} ${yFor(selector(pt)).toFixed(1)}`)
          .join(' ');

      const bPath = toPath((pt) =>
        metric === 'balance' ? pt.baseBalance : pt.baseCumulativeInterest,
      );
      const lPath = toPath((pt) =>
        metric === 'balance' ? pt.lowerPaymentBalance : pt.lowerPaymentCumulativeInterest,
      );
      const sPath = toPath((pt) =>
        metric === 'balance' ? pt.shorterTermBalance : pt.shorterTermCumulativeInterest,
      );

      const firstPt = safePoints[0];
      const lastPt = safePoints[safePoints.length - 1];
      const area = `${sPath} L ${xFor(lastPt.year).toFixed(1)} ${(padTop + plotH).toFixed(1)} L ${xFor(firstPt.year).toFixed(1)} ${(padTop + plotH).toFixed(1)} Z`;

      const yTickSteps = [0, 0.25, 0.5, 0.75, 1].map((ratio) => ({
        value: mY * ratio,
        y: padTop + plotH - ratio * plotH,
      }));

      const step = maxYr <= 8 ? 1 : maxYr <= 16 ? 2 : maxYr <= 30 ? 5 : 10;
      const xTickList: { year: number; x: number }[] = [];
      for (let yr = 0; yr <= maxYr; yr += step) {
        xTickList.push({ year: yr, x: xFor(yr) });
      }
      if (xTickList[xTickList.length - 1]?.year !== maxYr) {
        xTickList.push({ year: maxYr, x: xFor(maxYr) });
      }

      return {
        maxY: mY,
        maxYear: maxYr,
        basePath: bPath,
        lowerPath: lPath,
        shorterPath: sPath,
        shorterAreaPath: area,
        yTicks: yTickSteps,
        xTicks: xTickList,
      };
    }, [points, metric, plotW, plotH]);

  const activeIndex = hoverIndex !== null ? Math.min(points.length - 1, Math.max(0, hoverIndex)) : null;
  const activePoint = activeIndex !== null ? points[activeIndex] : points[points.length - 1];

  const activeX =
    activePoint && maxYear > 0 ? padLeft + (activePoint.year / maxYear) * plotW : padLeft;

  const getVal = (pt: ChartYearPoint, series: 'base' | 'lower' | 'shorter') => {
    if (metric === 'balance') {
      return series === 'base'
        ? pt.baseBalance
        : series === 'lower'
          ? pt.lowerPaymentBalance
          : pt.shorterTermBalance;
    }
    return series === 'base'
      ? pt.baseCumulativeInterest
      : series === 'lower'
        ? pt.lowerPaymentCumulativeInterest
        : pt.shorterTermCumulativeInterest;
  };

  return (
    <section className="bg-white border border-slate-200 rounded-xl p-5 sm:p-6 print-flat print-break-avoid">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 mb-4">
        <h2 className="text-base font-bold text-slate-900 tracking-tight">{heading}</h2>
        <div
          className="inline-flex items-center p-1 bg-slate-100 rounded-lg self-start sm:self-auto no-print"
          role="tablist"
        >
          <button
            type="button"
            role="tab"
            aria-selected={metric === 'balance'}
            onClick={() => setMetric('balance')}
            className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              metric === 'balance'
                ? 'bg-white text-slate-900 shadow-xs'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            {balanceTabLabel}
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={metric === 'interest'}
            onClick={() => setMetric('interest')}
            className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              metric === 'interest'
                ? 'bg-white text-slate-900 shadow-xs'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            {interestTabLabel}
          </button>
        </div>
      </div>

      {/* Live readout strip in tabular-nums */}
      {activePoint && (
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-4 px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-lg text-xs">
          <div>
            <div className="text-slate-500 font-medium">{yearLabel}</div>
            <div className="font-mono-num font-semibold text-slate-900 text-sm mt-0.5">
              {activePoint.year}
            </div>
          </div>
          <div>
            <div className="flex items-center gap-1.5 text-slate-600 font-medium">
              <span className="inline-block w-3 h-0.5 border-t-2 border-dashed border-slate-500" />
              <span className="truncate">{baseLabel}</span>
            </div>
            <div className="font-mono-num font-semibold text-slate-700 text-sm mt-0.5">
              {formatMoney(getVal(activePoint, 'base'))}
            </div>
          </div>
          <div>
            <div className="flex items-center gap-1.5 text-blue-800 font-medium">
              <span className="inline-block w-3 h-0.5 bg-[#1E40AF]" />
              <span className="truncate">{lowerLabel}</span>
            </div>
            <div className="font-mono-num font-semibold text-[#1E40AF] text-sm mt-0.5">
              {formatMoney(getVal(activePoint, 'lower'))}
            </div>
          </div>
          <div>
            <div className="flex items-center gap-1.5 text-emerald-700 font-medium">
              <span className="inline-block w-3 h-0.5 bg-[#059669]" />
              <span className="truncate">{shorterLabel}</span>
            </div>
            <div className="font-mono-num font-semibold text-[#059669] text-sm mt-0.5">
              {formatMoney(getVal(activePoint, 'shorter'))}
            </div>
          </div>
        </div>
      )}

      <div className="w-full overflow-hidden" dir="ltr">
        <svg
          viewBox={`0 0 ${width} ${height}`}
          className="w-full h-auto block select-none"
          role="img"
          aria-label={heading}
          onMouseLeave={() => setHoverIndex(null)}
        >
          <defs>
            <linearGradient id="amortizaShorterGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#059669" stopOpacity="0.16" />
              <stop offset="100%" stopColor="#059669" stopOpacity="0.01" />
            </linearGradient>
          </defs>

          {/* Horizontal Gridlines & Y Labels */}
          {yTicks.map((tick, i) => (
            <g key={i}>
              <line
                x1={padLeft}
                y1={tick.y}
                x2={width - padRight}
                y2={tick.y}
                stroke="#E2E8F0"
                strokeWidth="1"
              />
              <text
                x={padLeft - 8}
                y={tick.y + 4}
                textAnchor="end"
                fill="#64748B"
                fontSize="11"
                fontFamily="JetBrains Mono, monospace"
              >
                {formatMoney(tick.value, true)}
              </text>
            </g>
          ))}

          {/* X Axis Labels */}
          {xTicks.map((tick) => (
            <text
              key={tick.year}
              x={tick.x}
              y={height - 10}
              textAnchor="middle"
              fill="#64748B"
              fontSize="11"
              fontFamily="JetBrains Mono, monospace"
            >
              {tick.year}
            </text>
          ))}

          {/* Area under Shorter Term */}
          <path d={shorterAreaPath} fill="url(#amortizaShorterGrad)" />

          {/* Series Lines */}
          <path
            d={basePath}
            fill="none"
            stroke="#64748B"
            strokeWidth="2"
            strokeDasharray="6 4"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d={lowerPath}
            fill="none"
            stroke="#1E40AF"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d={shorterPath}
            fill="none"
            stroke="#059669"
            strokeWidth="2.75"
            strokeLinecap="round"
            strokeLinejoin="round"
          />

          {/* Hover vertical guideline & markers */}
          {activeIndex !== null && activePoint && (
            <g>
              <line
                x1={activeX}
                y1={padTop}
                x2={activeX}
                y2={padTop + plotH}
                stroke="#94A3B8"
                strokeWidth="1"
                strokeDasharray="3 3"
              />
              <circle
                cx={activeX}
                cy={padTop + plotH - (getVal(activePoint, 'base') / maxY) * plotH}
                r="4"
                fill="#FFFFFF"
                stroke="#64748B"
                strokeWidth="2"
              />
              <circle
                cx={activeX}
                cy={padTop + plotH - (getVal(activePoint, 'lower') / maxY) * plotH}
                r="4.5"
                fill="#FFFFFF"
                stroke="#1E40AF"
                strokeWidth="2.5"
              />
              <circle
                cx={activeX}
                cy={padTop + plotH - (getVal(activePoint, 'shorter') / maxY) * plotH}
                r="4.5"
                fill="#FFFFFF"
                stroke="#059669"
                strokeWidth="2.5"
              />
            </g>
          )}

          {/* Invisible interactive hit columns for smooth hovering */}
          {points.map((pt, idx) => {
            const colW = points.length > 1 ? plotW / points.length : plotW;
            const cx = padLeft + (pt.year / maxYear) * plotW;
            return (
              <rect
                key={pt.year}
                x={Math.max(padLeft, cx - colW / 2)}
                y={padTop}
                width={colW}
                height={plotH}
                fill="transparent"
                className="cursor-crosshair"
                onMouseEnter={() => setHoverIndex(idx)}
                onTouchStart={() => setHoverIndex(idx)}
              />
            );
          })}
        </svg>
      </div>
    </section>
  );
}
