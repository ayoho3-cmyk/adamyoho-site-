import React from 'react';
import { RoutePath } from '../types';

const EVENT_FORMATS = [
  {
    number: '01',
    title: 'Seated Dinners',
    description:
      'Multi-course dinners and private tastings, plated at your table and built around what local farms and ranches are bringing in.',
  },
  {
    number: '02',
    title: 'Cocktail Parties',
    description:
      'Passed bites, grazing boards, and chef-attended stations for gatherings where guests mingle rather than sit.',
  },
  {
    number: '03',
    title: 'Weddings & Rehearsal Dinners',
    description:
      'Rehearsal dinners, welcome parties, and wedding receptions with a menu designed around the couple and the season.',
  },
  {
    number: '04',
    title: 'Family-Style Gatherings',
    description:
      'Shared platters and generous courses for milestone birthdays, reunions, and casual celebrations.',
  },
];

interface EventsPageProps {
  onNavigate: (route: RoutePath, params?: Record<string, any>) => void;
}

export const EventsPage: React.FC<EventsPageProps> = ({
  onNavigate
}) => {
  return (
    <div id="events-page-container" className="pt-28 pb-24 text-[#f5f0e8] space-y-24 sm:space-y-32">
      
      {/* 1. Hero Header */}
      <section className="max-w-7xl mx-auto px-6 sm:px-12 md:px-20">
        <div className="max-w-4xl space-y-6">
          <h1 className="font-display text-[36px] sm:text-[54px] md:text-[64px] tracking-[3px] uppercase text-[#f5f0e8] leading-[1.08]">
            Private Dining & Bespoke Culinary Events
          </h1>
          <p className="font-text text-[18px] sm:text-[20px] text-[#d4cfc4] leading-relaxed">
            Exclusive chef-led private events built on the bounty of local farms and ranches, from seated dinners to cocktail parties and weddings.
          </p>
          <div className="pt-4 flex flex-wrap gap-4 items-center">
            <button
              id="events-inquire-cta-btn"
              onClick={() => onNavigate('contact', { branch: 'events' })}
              className="btn-pill-transparent text-[12px] px-8 py-3"
            >
              REQUEST PRIVATE EVENT DATE
            </button>
          </div>
        </div>
      </section>

      {/* 2. Event Formats */}
      <section className="max-w-7xl mx-auto px-6 sm:px-12 md:px-20 space-y-10">
        <div className="max-w-3xl space-y-4">
          <span className="font-mono-kitchen text-[11px] tracking-[3px] text-[#c1651a] uppercase block">
            EVENT FORMATS
          </span>
          <h2 className="font-display text-[28px] sm:text-[38px] tracking-[2px] uppercase text-[#f5f0e8] leading-[1.1]">
            Built Around Your Occasion
          </h2>
          <p className="font-text text-[16px] text-[#d4cfc4] leading-relaxed">
            Seated or standing, intimate or a full celebration, every menu is written for your event and the season.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {EVENT_FORMATS.map((format) => (
            <div
              key={format.number}
              className="bg-[#161514] border border-[#2a2825] p-8 space-y-4 rounded-none"
            >
              <span className="font-mono-kitchen text-[12px] tracking-[2px] text-[#c1651a] block">
                {format.number}
              </span>
              <h3 className="font-display text-[20px] tracking-[1.5px] uppercase text-[#f5f0e8]">
                {format.title}
              </h3>
              <p className="font-text text-[14px] text-[#d4cfc4] leading-relaxed">
                {format.description}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* 3. Date Reservation & Custom Menus Funnel */}
      <section className="max-w-4xl mx-auto px-6 text-center space-y-6 pt-12 border-t border-[#1c1a18]">
        <div className="p-10 bg-[#161514] border border-[#423e38] space-y-6">
          <span className="font-mono-kitchen text-[11px] tracking-[3px] text-[#c1651a] uppercase block">
            DATE RESERVATION & CUSTOM MENUS
          </span>
          <h3 className="font-display text-[28px] sm:text-[38px] tracking-[2px] uppercase text-[#f5f0e8]">
            Commission a Private Tasting
          </h3>
          <p className="font-text text-[16px] text-[#d4cfc4] max-w-xl mx-auto">
            Provide your target date, guest count, and location in our event intake to receive menu concepts and availability.
          </p>
          <div className="pt-2 flex justify-center">
            <button
              id="events-funnel-intake-btn"
              onClick={() => onNavigate('contact', { branch: 'events' })}
              className="btn-pill-transparent text-[12px] px-9 py-3"
            >
              GO TO EVENTS INTAKE →
            </button>
          </div>
        </div>
      </section>

    </div>
  );
};
