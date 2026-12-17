'use client';

import { MenuData } from '@/shared/data/menu.data';
import { useState } from 'react';



export default function MobileMenu() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      {/* Кнопка-бургер: видна только на мобильных */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="lg:hidden z-50 p-2 text-orange-400 hover:text-blue-600 focus:outline-none"
        aria-label="Открыть меню"
        aria-expanded={isOpen}
      >
        {/* Иконка меняется: бургер ↔ крестик */}
        <svg
          className="w-6 h-6 "
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          {isOpen ? (
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
          ) : (
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16" />
          )}
        </svg>
      </button>

      {/* Выпадающая панель */}
      <div
        className={`lg:hidden absolute z-40 top-16 left-0 w-full bg-blue-500 border-b shadow-lg transition-all duration-300 ease-out ${
          isOpen
            ? 'opacity-100 translate-y-0 pointer-events-auto'
            : 'opacity-0 -translate-y-2 pointer-events-none'
        }`}
      >
        <nav className="flex flex-col px-4 py-2">
          {MenuData.map((item,key) => (
            <a
              key={key}
              href={item.url}
              onClick={() => setIsOpen(false)}
              className="py-3 text-white hover:text-orange-400 border-b last:border-b-0 border-orange-200"
            >
              {item.label}
            </a>
          ))}
        </nav>
      </div>
    </>
  );
}