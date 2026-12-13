'use client';

import React, {useEffect, useState, useSyncExternalStore} from 'react';
import {createPortal} from 'react-dom';
import Image from 'next/image';
import {AnimatePresence, motion} from 'motion/react';
import {ArrowRight, ChevronRight, Menu, X} from 'lucide-react';
import type {SectionKey} from './InfoDrawer';

interface HeaderProps {
  onNavigate: (section: SectionKey) => void;
}

const NAV_ITEMS: {num: string; label: string; key: SectionKey}[] = [
  {num: '01', label: 'A Lista', key: 'a-lista'},
  {num: '02', label: 'Propostas', key: 'propostas'},
  {num: '03', label: 'Equipa', key: 'equipa'},
  {num: '04', label: 'Projectos', key: 'projectos'},
  {num: '05', label: 'Contactos', key: 'contactos'},
];

const subscribeNoop = () => () => {};

export default function Header({onNavigate}: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const isClient = useSyncExternalStore(
    subscribeNoop,
    () => true,
    () => false
  );

  useEffect(() => {
    if (!mobileMenuOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setMobileMenuOpen(false);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [mobileMenuOpen]);

  const handleNavClick = (key: SectionKey) => {
    setMobileMenuOpen(false);
    onNavigate(key);
  };

  const sidebarOverlay = isClient
    ? createPortal(
          <AnimatePresence>
            {mobileMenuOpen && (
              <div
                className="lg:hidden fixed inset-0 z-[100] flex justify-end"
                role="dialog"
                aria-modal="true"
                aria-label="Menu de navegação móvel"
              >
                {/* Backdrop covering Hero and entire page */}
                <motion.div
                  initial={{opacity: 0}}
                  animate={{opacity: 1}}
                  exit={{opacity: 0}}
                  transition={{duration: 0.22, ease: 'easeOut'}}
                  onClick={() => setMobileMenuOpen(false)}
                  className="fixed inset-0 bg-[#102B60]/50 backdrop-blur-[3px]"
                  aria-hidden="true"
                />

                {/* Slide-over Sidebar Panel */}
                <motion.aside
                  initial={{x: '100%'}}
                  animate={{x: 0}}
                  exit={{x: '100%'}}
                  transition={{duration: 0.28, ease: [0.16, 1, 0.3, 1]}}
                  className="relative z-10 w-[min(86vw,340px)] h-full bg-white border-l border-[#DFE5EF] shadow-2xl flex flex-col justify-between overflow-y-auto"
                >
                  <div>
                    {/* Sidebar Header */}
                    <div className="px-5 py-4 border-b border-[#DFE5EF] flex items-center justify-between gap-3">
                      <a
                        href="#topo"
                        onClick={() => setMobileMenuOpen(false)}
                        aria-label="LISTA B · AEUGS — Página inicial"
                        className="shrink-0 flex items-center focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#102B60]"
                      >
                        <div className="relative w-[132px] aspect-[1452/460] overflow-hidden">
                          <Image
                            src="/assets/aistudio/WhatsApp_Image_2026-12-11_at_16.07.07_d0ede056.jpeg"
                            alt="LISTA B — Uma Nova Etapa, O Mesmo Compromisso!"
                            fill
                            sizes="132px"
                            referrerPolicy="no-referrer"
                            className="object-cover object-[50%_48%] mix-blend-multiply"
                          />
                        </div>
                      </a>

                      <button
                        type="button"
                        onClick={() => setMobileMenuOpen(false)}
                        aria-label="Fechar menu de navegação"
                        className="inline-flex items-center justify-center w-10 h-10 rounded-full border border-[#DFE5EF] bg-[#F5F7FA] text-[#102B60] hover:border-[#102B60] hover:bg-white transition-colors cursor-pointer shrink-0"
                      >
                        <X className="w-5 h-5" aria-hidden="true" />
                      </button>
                    </div>

                    {/* Section Label */}
                    <div className="px-5 pt-5 pb-2 flex items-center gap-2.5">
                      <span
                        aria-hidden="true"
                        className="inline-block w-7 h-[3.5px] rounded-[10px] bg-[#EF791B]"
                      />
                      <span className="text-[11.5px] font-bold tracking-[0.06em] uppercase text-[#465775]">
                        Navegação
                      </span>
                    </div>

                    {/* Navigation Links */}
                    <nav aria-label="Menu móvel" className="px-3 py-1">
                      {NAV_ITEMS.map((item) => (
                        <button
                          key={item.key}
                          type="button"
                          onClick={() => handleNavClick(item.key)}
                          className="group w-full flex items-center justify-between px-3 py-3.5 rounded-[12px] text-left text-[#102B60] hover:bg-[#F5F7FA] active:bg-[#EAEFF6] transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#102B60]"
                        >
                          <span className="flex items-center gap-3">
                            <span className="text-[12px] font-bold text-[#EF791B] tabular-nums w-5">
                              {item.num}
                            </span>
                            <span className="text-[16px] font-bold tracking-[-0.01em] group-hover:text-[#EF791B] transition-colors">
                              {item.label}
                            </span>
                          </span>
                          <ChevronRight
                            className="w-4 h-4 text-[#465775] group-hover:text-[#EF791B] group-hover:translate-x-0.5 transition-all"
                            aria-hidden="true"
                          />
                        </button>
                      ))}
                    </nav>
                  </div>

                  {/* Sidebar Footer & Primary CTA */}
                  <div className="p-5 mt-6 border-t border-[#DFE5EF] bg-[#F5F7FA] space-y-4">
                    <button
                      type="button"
                      onClick={() => handleNavClick('junta-te')}
                      className="group w-full min-h-[48px] bg-[#102B60] text-white text-[15px] font-bold rounded-[32px] px-5 py-3 inline-flex items-center justify-center gap-2 hover:bg-[#16387A] transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#102B60]"
                    >
                      <span>Junta-te a nós</span>
                      <ArrowRight
                        className="w-4 h-4 stroke-[2.25] transition-transform duration-150 group-hover:translate-x-1"
                        aria-hidden="true"
                      />
                    </button>

                    <div className="text-center">
                      <div className="text-[12px] font-bold text-[#102B60] tracking-[0.02em]">
                        LISTA B · AEUGS
                      </div>
                      <div className="mt-0.5 text-[11.5px] font-medium text-[#465775]">
                        Representar · Servir · Transformar
                      </div>
                    </div>
                  </div>
                </motion.aside>
              </div>
            )}
          </AnimatePresence>,
          document.body
        )
      : null;

  return (
    <header className="relative z-40 w-full h-[64px] sm:h-[76px] lg:h-[calc(114*var(--u))] px-4 sm:px-8 md:px-12 lg:px-[calc(80*var(--u))] border-b border-[#DFE5EF] bg-transparent flex items-center justify-between">
      {/* Zone 1: Left section — Official LISTA B Logo */}
      <a
        href="#topo"
        aria-label="LISTA B · AEUGS — Página inicial"
        className="shrink-0 flex items-center focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#102B60]"
      >
        <div className="relative w-[138px] sm:w-[178px] lg:w-[calc(236*var(--u))] aspect-[1452/460] overflow-hidden">
          <Image
            src="/assets/aistudio/WhatsApp_Image_2026-12-11_at_16.07.07_d0ede056.jpeg"
            alt="LISTA B — Uma Nova Etapa, O Mesmo Compromisso!"
            fill
            priority
            sizes="(max-width: 640px) 138px, (max-width: 1024px) 178px, 236px"
            referrerPolicy="no-referrer"
            className="object-cover object-[50%_48%] mix-blend-multiply"
          />
        </div>
      </a>

      {/* Zone 2: Center section — Horizontal Navigation (17px font, 48px spacing on 1648x928) */}
      <nav
        aria-label="Navegação principal"
        className="hidden lg:flex items-center lg:gap-[calc(48*var(--u))]"
      >
        {NAV_ITEMS.map((item) => (
          <button
            key={item.key}
            type="button"
            onClick={() => handleNavClick(item.key)}
            className="text-[calc(17*var(--u))] font-semibold text-[#102B60] hover:text-[#EF791B] transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#102B60]"
          >
            {item.label}
          </button>
        ))}
      </nav>

      {/* Zone 3: Right section — Main Header CTA (px 27, py 15, radius 32, 17px bold on 1648x928) */}
      <div className="flex items-center gap-2.5 sm:gap-3 shrink-0">
        <button
          type="button"
          onClick={() => handleNavClick('junta-te')}
          className="group inline-flex items-center justify-center gap-1.5 sm:gap-2 lg:gap-[calc(10*var(--u))] bg-[#102B60] text-white text-[12.5px] sm:text-[14px] lg:text-[calc(17*var(--u))] font-bold rounded-[32px] lg:rounded-[calc(32*var(--u))] px-3.5 py-2.5 sm:px-5 lg:px-[calc(27*var(--u))] lg:py-[calc(15*var(--u))] leading-none hover:bg-[#16387A] transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#102B60]"
        >
          <span>Junta-te a nós</span>
          <ArrowRight
            className="w-3.5 h-3.5 sm:w-4 sm:h-4 lg:w-[calc(17*var(--u))] lg:h-[calc(17*var(--u))] stroke-[2.25] transition-transform duration-150 group-hover:translate-x-1"
            aria-hidden="true"
          />
        </button>

        <button
          type="button"
          onClick={() => setMobileMenuOpen((prev) => !prev)}
          aria-expanded={mobileMenuOpen}
          aria-label={mobileMenuOpen ? 'Fechar menu de navegação' : 'Abrir menu de navegação'}
          className="lg:hidden inline-flex items-center justify-center w-11 h-11 rounded-full border border-[#DFE5EF] bg-white text-[#102B60] hover:border-[#102B60] transition-colors cursor-pointer"
        >
          {mobileMenuOpen ? (
            <X className="w-5 h-5" aria-hidden="true" />
          ) : (
            <Menu className="w-5 h-5" aria-hidden="true" />
          )}
        </button>
      </div>

      {/* High-Priority Mobile Sidebar Portal */}
      {sidebarOverlay}
    </header>
  );
}
