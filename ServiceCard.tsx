/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import * as Icons from 'lucide-react';
import { Service } from '../types';

interface ServiceCardProps {
  key?: string;
  service: Service;
  selected: boolean;
  onSelect: (id: string) => void;
}

export default function ServiceCard({ service, selected, onSelect }: ServiceCardProps) {
  // Gracefully fetch Lucide Icon by name
  const IconComponent = (Icons as any)[service.icon] || Icons.Sparkles;

  return (
    <div 
      className={`relative bg-white rounded-3xl border transition-all duration-300 p-6 flex flex-col justify-between ${
        selected 
          ? 'border-bento-green ring-2 ring-bento-green/10 shadow-lg scale-[1.01] z-10' 
          : 'border-stone-200/80 hover:border-bento-green/60 shadow-sm hover:shadow-md'
      }`}
      id={`service_card_${service.id}`}
    >
      {service.popular && (
        <span className="absolute -top-3 left-6 bg-[#D4A373] text-white text-[10px] font-extrabold tracking-wider uppercase px-3.5 py-1 rounded-full shadow-sm">
          Highly Popular
        </span>
      )}

      <div>
        {/* Header Block / Icon */}
        <div className="flex items-center gap-4 mb-4">
          <div className={`p-3 rounded-2xl flex items-center justify-center transition-colors duration-150 ${
            selected ? 'bg-bento-lightgreen text-bento-dark' : 'bg-bento-cream border border-bento-lightgreen/50 text-bento-green'
          }`}>
            <IconComponent className="w-5.5 h-5.5" />
          </div>
          <div>
            <h3 className="font-display font-extrabold text-[#1A3A3A] text-lg leading-tight">{service.name}</h3>
            <p className="text-xs text-bento-green font-mono font-bold mt-0.5">
              ${service.price} / {service.unit}
            </p>
          </div>
        </div>

        {/* Short Description */}
        <p className="text-sm text-bento-olive/90 leading-relaxed mb-6">
          {service.description}
        </p>

        {/* Feature Checkmarks */}
        <ul className="space-y-2.5 mb-8">
          {service.features.map((feat, idx) => (
            <li key={idx} className="flex items-start gap-2.5 text-xs text-bento-olive">
              <Icons.Check className="w-4 h-4 text-bento-green shrink-0 mt-0.5" />
              <span>{feat}</span>
            </li>
          ))}
        </ul>
      </div>

      {/* Booking selection CTA */}
      <button
        onClick={() => onSelect(service.id)}
        className={`w-full py-3 rounded-2xl text-xs font-extrabold uppercase tracking-wide transition-all duration-200 ${
          selected 
            ? 'bg-bento-dark text-white hover:bg-bento-dark/90 shadow-sm' 
            : 'bg-[#E9EDC9]/40 hover:bg-[#E9EDC9]/70 text-bento-dark border border-[#CCD5AE]/40'
        }`}
        id={`btn_book_service_card_${service.id}`}
      >
        {selected ? 'Selected for Booking' : 'Book This Service'}
      </button>
    </div>
  );
}
