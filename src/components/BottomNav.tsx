import React from 'react';
import { useSanad } from '../context/SanadContext';
import type { ScreenId } from '../types/sanad';
import { BookOpenIcon, HomeIcon, SanadTreeIcon, SearchCheckIcon, UserIcon } from './Icons';

interface NavItem {
  id: ScreenId;
  label: string;
  icon: React.ReactNode;
}

const NAV_ITEMS: NavItem[] = [
  { id: 'periksa', label: 'Periksa', icon: <SearchCheckIcon size={22} /> },
  { id: 'pohon-sanad', label: 'Sanad', icon: <SanadTreeIcon size={22} /> },
  { id: 'beranda', label: 'Beranda', icon: <HomeIcon size={22} /> },
  { id: 'madrasah', label: 'Madrasah', icon: <BookOpenIcon size={22} /> },
  { id: 'profil', label: 'Profil', icon: <UserIcon size={22} /> },
];

export const BottomNav: React.FC<{ activeOverride?: ScreenId }> = ({ activeOverride }) => {
  const { screen, navigate } = useSanad();
  const current = activeOverride ?? screen;

  return (
    <nav
      aria-label="Navigasi utama"
      className="flex justify-around border-t border-[#CFE3D2] p-1.5 bg-white shrink-0"
    >
      {NAV_ITEMS.map((item) => {
        const isActive = current === item.id;
        return (
          <button
            key={item.id}
            type="button"
            onClick={() => navigate(item.id)}
            className={`min-h-12 min-w-16 flex flex-col items-center justify-center text-[11px] text-[#245C2E] rounded-[14px] cursor-pointer transition ${
              isActive ? 'bg-[#E8F5EA] font-semibold' : 'bg-transparent font-normal hover:bg-[#f4faf5]'
            }`}
          >
            {item.icon}
            <span>{item.label}</span>
          </button>
        );
      })}
    </nav>
  );
};
