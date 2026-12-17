import React, { useState, useEffect } from 'react';
import { Menu, X, ArrowUpRight } from 'lucide-react';
import { Logo } from './Logo';

interface NavbarProps {
  onOpenQuote: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onOpenQuote }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('inicio');

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 24);
      const sections = ['inicio', 'diagnostico', 'servicos', 'solucoes-profissionais', 'portfolio', 'beneficios', 'depoimentos', 'contato'];
      const position = window.scrollY + 180;
      for (const section of sections) {
        const element = document.getElementById(section);
        if (element && position >= element.offsetTop && position < element.offsetTop + element.offsetHeight) {
          setActiveSection(section);
          break;
        }
      }
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (!isOpen) return;
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setIsOpen(false);
    };
    document.addEventListener('keydown', closeOnEscape);
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', closeOnEscape);
      document.body.style.overflow = '';
    };
  }, [isOpen]);

  const navLinks = [
    { name: 'Início', href: '#inicio', id: 'inicio' },
    { name: 'Serviços', href: '#servicos', id: 'servicos' },
    { name: 'Diagnóstico', href: '#diagnostico', id: 'diagnostico' },
    { name: 'Soluções', href: '#solucoes-profissionais', id: 'solucoes-profissionais' },
    { name: 'Portfólio', href: '#portfolio', id: 'portfolio' },
    { name: 'Diferenciais', href: '#beneficios', id: 'beneficios' },
    { name: 'Processo', href: '#depoimentos', id: 'depoimentos' },
    { name: 'Contato', href: '#contato', id: 'contato' },
    { name: 'Guia Digital', href: '/guia-digital/', id: 'guia-digital' },
  ];

  const handleQuote = () => {
    setIsOpen(false);
    onOpenQuote();
  };

  return (
    <nav className={`fixed inset-x-0 top-0 z-40 w-full transition-all duration-300 ${isScrolled ? 'border-b border-white/[0.08] bg-[#080b10]/90 py-2.5 shadow-[0_12px_40px_rgba(0,0,0,.28)] backdrop-blur-2xl' : 'bg-gradient-to-b from-[#080b10]/70 to-transparent py-4'}`}>
      <div className="mx-auto flex h-14 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <a href="#inicio" onClick={() => setIsOpen(false)} className="flex shrink-0 items-center rounded-lg focus-visible:outline-none" aria-label="Gencypop — início">
          <Logo iconSize={32} />
        </a>

        <div className="hidden items-center gap-5 xl:flex">
          {navLinks.map((link) => (
            <a key={link.id} href={link.href} className={`relative py-2 text-[12px] font-semibold tracking-wide transition-colors hover:text-white ${activeSection === link.id ? 'text-[#55c9f5]' : 'text-gray-400'}`}>
              {link.name}
              {activeSection === link.id && <span className="absolute inset-x-0 -bottom-0.5 h-0.5 rounded-full bg-gradient-to-r from-[#38bdf8] to-[#8bdc65]" />}
            </a>
          ))}
        </div>

        <div className="hidden xl:block">
          <button onClick={onOpenQuote} className="inline-flex items-center gap-2 rounded-full border border-[#38bdf8]/30 bg-[#38bdf8] px-5 py-2.5 text-xs font-extrabold text-[#06111a] shadow-[0_8px_28px_rgba(56,189,248,.2)] transition-all hover:-translate-y-0.5 hover:bg-[#72d5ff]">
            Solicitar orçamento <ArrowUpRight size={15} />
          </button>
        </div>

        <button onClick={() => setIsOpen(!isOpen)} className="rounded-xl border border-white/10 bg-white/[0.04] p-2.5 text-gray-200 transition hover:border-white/20 hover:bg-white/10 xl:hidden" aria-label={isOpen ? 'Fechar menu' : 'Abrir menu'} aria-expanded={isOpen} aria-controls="mobile-navigation">
          {isOpen ? <X size={21} /> : <Menu size={21} />}
        </button>
      </div>

      {isOpen && (
        <div id="mobile-navigation" className="fixed inset-0 top-[72px] z-40 overflow-y-auto border-t border-white/10 bg-[#080b10]/[.98] px-5 pb-8 pt-5 backdrop-blur-2xl xl:hidden">
          <div className="mx-auto flex max-w-xl flex-col gap-1">
            {navLinks.map((link, index) => (
              <a key={link.id} href={link.href} onClick={() => setIsOpen(false)} className={`flex items-center justify-between rounded-xl px-4 py-3.5 text-base font-semibold transition ${activeSection === link.id ? 'bg-[#38bdf8]/10 text-[#70d4fb]' : 'text-gray-300 hover:bg-white/[0.05] hover:text-white'}`}>
                <span>{link.name}</span><span className="text-xs text-gray-600">0{index + 1}</span>
              </a>
            ))}
            <button onClick={handleQuote} className="mt-4 flex w-full items-center justify-center gap-2 rounded-xl bg-[#38bdf8] px-5 py-4 text-sm font-extrabold text-[#06111a]">
              Solicitar orçamento <ArrowUpRight size={17} />
            </button>
            <p className="mt-4 text-center text-xs text-gray-500">Vamos conversar sobre o próximo passo do seu negócio.</p>
          </div>
        </div>
      )}
    </nav>
  );
};
