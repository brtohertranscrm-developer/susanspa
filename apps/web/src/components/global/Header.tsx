'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from './WebsiteImages';
import { useSiteConfig } from '@/components/global/SiteConfigProvider';
import { useLayoutContent } from '@/components/global/SiteContentProvider';
import { cn } from '@/lib/utils';
import { Room } from '@/types';
import { MenuOverlay } from './MenuOverlay';

interface HeaderProps {
  rooms?: Room[];
  hideDesktopNav?: boolean;
}

export const Header: React.FC<HeaderProps> = () => {
  const site = useSiteConfig();
  const { logos, header } = useLayoutContent();
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 40);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <>
      <header
        className={cn(
          'fixed top-0 left-0 right-0 z-40 transition-all duration-500 ease-in-out',
          isScrolled
            ? 'bg-[#10241F]/95 backdrop-blur-md py-3.5 border-b border-white/10 shadow-xl'
            : 'bg-gradient-to-b from-black/30 to-transparent py-5'
        )}
      >
        <div className="max-w-wide mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-3 items-center">
          
          {/* Left: Menu Trigger */}
          <div className="flex items-center justify-start">
            <button
              onClick={() => setIsMenuOpen(true)}
              className="flex items-center space-x-3 text-ivory hover:text-white group transition-all duration-300 py-2 min-h-[44px] min-w-[44px]"
              aria-label="Buka Menu Navigasi"
            >
              <div className="flex flex-col space-y-1.5 justify-center w-6">
                <span className="block h-[1px] w-full bg-white transition-colors"></span>
                <span className="block h-[1px] w-full bg-white transition-colors"></span>
              </div>
              <span className="hidden sm:block text-[11px] font-medium uppercase tracking-[0.2em] mt-0.5">{header.menuLabel}</span>
            </button>
          </div>

          {/* Center: Brand Logo */}
          <div className="flex items-center justify-center">
            <Link href="/" className="flex items-center group py-1">
              <Image slot="logoGold"
                src={logos.header}
                alt={site.name}
                width={170}
                height={75}
                priority
                className={cn(
                  'h-10 sm:h-12 w-auto object-contain transition-all duration-300 group-hover:opacity-80 drop-shadow-md',
                  logos.headerWhite && 'brightness-0 invert',
                )}
              />
            </Link>
          </div>

          {/* Right: Book Now CTA */}
          <div className="flex items-center justify-end">
            <a
              href={site.bookingEngineUrl}
              target="_blank"
              rel="noopener noreferrer"
              className={cn(
                'border border-white/75 hover:border-white text-white px-4 sm:px-6 py-2 min-h-[44px] inline-flex items-center justify-center whitespace-nowrap rounded-sm text-[10px] sm:text-xs font-medium uppercase tracking-[0.2em] transition-all duration-300',
                isScrolled
                  ? 'bg-transparent hover:bg-white/10'
                  : 'bg-forest-deep/75 hover:bg-forest-deep'
              )}
            >
              {header.reserveLabel}
            </a>
          </div>

        </div>
      </header>

      <MenuOverlay
        isOpen={isMenuOpen}
        onClose={() => setIsMenuOpen(false)}
      />
    </>
  );
};
