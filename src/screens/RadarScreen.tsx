import React, { useState } from 'react';
import { RadarPinIcon } from '../components/Icons';
import { PageHeader } from '../components/PageHeader';
import { RADAR_ALERTS } from '../data/mockSanadData';

type RegionFilter = 'Semua' | 'Banjar' | 'Jawa' | 'Sunda';
const FILTERS: RegionFilter[] = ['Semua', 'Banjar', 'Jawa', 'Sunda'];

const SEVERITY_COLOR = {
  high: '#A52A20',
  medium: '#A8480F',
  low: '#85601A',
};

export const RadarScreen: React.FC = () => {
  const [filter, setFilter] = useState<RegionFilter>('Semua');

  const visibleAlerts =
    filter === 'Semua' ? RADAR_ALERTS : RADAR_ALERTS.filter((a) => a.region === filter);

  return (
    <div className="flex-1 flex flex-col bg-white overflow-hidden">
      <PageHeader title="Radar Daerah" />

      <main className="flex-1 px-[18px] py-2.5 flex flex-col gap-[9px] overflow-y-auto sanad-scroll">
        <div className="flex gap-1.5 flex-wrap">
          {FILTERS.map((region) => {
            const active = filter === region;
            return (
              <button
                key={region}
                type="button"
                onClick={() => setFilter(region)}
                className={`min-h-11 rounded-full border-[1.5px] border-[#245C2E] font-semibold text-[14px] px-3.5 cursor-pointer transition ${
                  active ? 'bg-[#245C2E] text-white' : 'bg-white text-[#245C2E] hover:bg-[#E8F5EA]'
                }`}
              >
                {region}
              </button>
            );
          })}
        </div>

        <div className="bg-[#E8F5EA] border border-[#CFE3D2] rounded-2xl px-[13px] py-[11px] flex flex-col gap-1.5">
          <svg viewBox="0 0 320 130" role="img" aria-label="Peta skematis titik hoaks" className="w-full">
            <path
              fill="#BFDDC4"
              d="M5 20l25-10 55 70-18 12zM80 98l80 6-5 13-72-8zM105 25l48-13 14 34-25 28-37-15zM178 28l28-4-8 20 16 25-14 5-16-22zM245 42l65 8v45l-30-10z"
            />
            <g>
              {visibleAlerts.map((alert) => (
                <circle
                  key={alert.id}
                  cx={alert.pinX}
                  cy={alert.pinY}
                  r="7"
                  fill={SEVERITY_COLOR[alert.severity]}
                  className="cursor-pointer"
                  onClick={() => setFilter(alert.region)}
                >
                  <title>{alert.region}: {alert.quote}</title>
                </circle>
              ))}
            </g>
          </svg>
        </div>

        <h2 className="m-0 text-[15px] font-bold leading-[1.3] text-[#17281B]">
          Peringatan bahasa lokal
        </h2>

        {visibleAlerts.map((alert) => {
          const color = SEVERITY_COLOR[alert.severity];
          return (
            <div
              key={alert.id}
              className="bg-white border border-[#CFE3D2] rounded-2xl px-[13px] py-[11px] flex items-center gap-[11px]"
            >
              <div className="w-10 h-10 shrink-0 rounded-xl bg-[#E8F5EA] flex items-center justify-center">
                <RadarPinIcon size={22} stroke={color} />
              </div>
              <div>
                <h3 className="m-0 text-[14px] font-bold leading-[1.3]" style={{ color }}>
                  {alert.quote}
                </h3>
                <p className="m-0 text-[12px] leading-[1.4] text-[#4A5A4E]">{alert.description}</p>
              </div>
            </div>
          );
        })}
      </main>
    </div>
  );
};
