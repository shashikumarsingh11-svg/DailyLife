import React from 'react';
import { Icons } from './Icon';

interface LayoutProps {
  children: React.ReactNode;
  title?: string;
  onBack?: () => void;
  className?: string;
  cardClassName?: string;
}

export const Layout: React.FC<LayoutProps> = ({ children, title, onBack, className = '', cardClassName = 'bg-white' }) => {
  return (
    <div id="layout-root" className="min-h-screen bg-gray-100 flex justify-center print:bg-white print:h-auto print:block">
      <div id="layout-card" className={`w-full max-w-md min-h-screen shadow-xl relative flex flex-col print:w-full print:max-w-none print:shadow-none print:h-auto print:min-h-0 ${cardClassName}`}>
        {title && (
          <header className="bg-indigo-600 text-white p-4 flex items-center sticky top-0 z-10 no-print print:hidden">
            {onBack && (
              <button onClick={onBack} className="mr-3 p-1 hover:bg-indigo-700 rounded-full">
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m15 18-6-6 6-6"/></svg>
              </button>
            )}
            <h1 className="text-lg font-semibold truncate">{title}</h1>
          </header>
        )}
        <main id="layout-main" className={`flex-1 p-4 ${className}`}>
          {children}
        </main>
      </div>
    </div>
  );
};