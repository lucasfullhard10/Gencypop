import { useState, useEffect } from 'react';
import { GuiaDigital } from './components/GuiaDigital';
import { motion } from 'motion/react';
import {
  ArrowRight,
  Phone,
  Sparkles,
  ArrowUpRight,
  Mail,
  MessageCircle,
} from 'lucide-react';

import { SERVICES, BENEFITS } from './data';
import { Service } from './types';
import { Logo } from './components/Logo';
import { Navbar } from './components/Navbar';
import { ServiceCard } from './components/ServiceCard';
import { BenefitItem } from './components/BenefitItem';
import { QuoteModal } from './components/QuoteModal';
import { SolutionsSection } from './components/SolutionsSection';
import { DiagnosticQuiz } from './components/DiagnosticQuiz';
import { ProjectShowcase } from './components/ProjectShowcase';
import { SolutionToast } from './components/SolutionToast';
import { NextLevelSection } from './components/NextLevelSection';
import { DecisionFAQ } from './components/DecisionFAQ';
import { SEOServiceSection } from './components/SEOServiceSection';

export default function App() {
  const [modalOpen, setModalOpen] = useState(false);
  const [selectedService, setSelectedService] = useState<Service | null>(null);
  const [welcomeOpen, setWelcomeOpen] = useState(false);
  const [welcomeNeed, setWelcomeNeed] = useState('');

  useEffect(() => {
    if (sessionStorage.getItem('gencypop-entry-cta-seen')) return;
    const timer = window.setTimeout(() => setWelcomeOpen(true), 900);
    sessionStorage.setItem('gencypop-entry-cta-seen', '1');
    return () => window.clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (!welcomeOpen) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setWelcomeOpen(false);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [welcomeOpen]);

  const goToDiagnostic = () => {
    setWelcomeOpen(false);
    window.setTimeout(() => document.getElementById('diagnostico')?.scrollIntoView({ behavior: 'smooth', block: 'start' }), 120);
  };

  useEffect(() => {
    const isGuide = window.location.pathname.replace(/\/+$/, '') === '/guia-digital';
    if (isGuide) {
      document.title = 'Guia Digital: Sites, Sistemas e Lojas Virtuais | Gencypop';
      const description = 'Aprenda o que é um site, site institucional, loja virtual, sistema e sistema personalizado. Guia simples da Gencypop para entender soluções digitais.';
      let meta = document.querySelector('meta[name="description"]');
      if (!meta) { meta = document.createElement('meta'); meta.setAttribute('name', 'description'); document.head.appendChild(meta); }
      meta.setAttribute('content', description);
      let canonical = document.querySelector('link[rel="canonical"]');
      if (!canonical) { canonical = document.createElement('link'); canonical.setAttribute('rel', 'canonical'); document.head.appendChild(canonical); }
      canonical.setAttribute('href', 'https://gencypop.com.br/guia-digital/');
    }
  }, []);

  if (window.location.pathname.replace(/\/+$/, '') === '/guia-digital') return <GuiaDigital />;

  const handleOpenQuoteWithService = (service: Service) => {
    setSelectedService(service);
    setModalOpen(true);
  };

  const handleOpenQuoteGeneral = () => {
    setSelectedService(null);
    setModalOpen(true);
  };

  const handleOpenSolutionQuote = (solutionName: string, placeholderGoal: string) => {
    setSelectedService({
      id: `sol-${solutionName.toLowerCase().replace(/\s+/g, '-')}`,
      name: `${solutionName}`,
      shortDesc: `Plano Profissional: ${solutionName}`,
      longDesc: `Plano Profissional: ${solutionName}`,
      iconName: 'Sparkles',
      slug: 'solucoes',
      placeholderText: placeholderGoal
    });
    setModalOpen(true);
  };

  const speakOnWhatsAppGeneral = () => {
    const rawMsg = 'Olá! Acessei o site da Gencypop e gostaria de conversar sobre um projeto digital para minha empresa. Quero entender as opções, escopo, prazo e investimento.';
    const url = `https://api.whatsapp.com/send?phone=5562999977530&text=${encodeURIComponent(rawMsg)}`;
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  return (
    <div className="min-h-screen bg-[#F5F7FA] text-[#15263B] relative overflow-hidden font-sans">
      

      {/* 2. Top Header Navigation */}
      <Navbar onOpenQuote={handleOpenQuoteGeneral} />

      {/* 3. HERO SECTION */}
      <header id="inicio" className="relative pt-32 pb-20 md:pt-40 md:pb-28 lg:pt-48 lg:pb-36 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
            
            {/* Hero Text Frame */}
            <div className="lg:col-span-6 flex flex-col items-start text-left">
              {/* Floating intro badge */}
              <motion.div
                initial={{ opacity: 0, y: -15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
                className="flex items-center gap-2 px-4 py-2 rounded-full bg-white border border-[#dce4ec] hover:border-[#1687B8]/30 transition-all duration-300 backdrop-blur-md mb-6 hover:shadow-sm cursor-pointer select-none"
              >
                <Sparkles size={14} className="text-[#1687B8]" />
                <span className="text-[11px] font-bold text-[#34495e] tracking-widest uppercase">
                  SOLUÇÕES DIGITAIS SOB MEDIDA
                </span>
              </motion.div>

              {/* Dynamic Heading */}
              <motion.h1
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.1 }}
                className="text-4xl sm:text-5xl md:text-6xl font-extrabold tracking-tight text-[#15263B] leading-[1.1] mb-6"
              >
                Sites, lojas virtuais e sistemas{' '}
                <span className="text-[#1687B8]">
                  feitos para o seu negócio crescer
                </span>
              </motion.h1>

              {/* Subtitle */}
              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.2 }}
                className="text-base sm:text-lg md:text-xl text-[#405367] font-medium leading-relaxed max-w-2xl mb-8"
              >
                Desenvolvemos sites, lojas virtuais e sistemas personalizados para apresentar sua empresa, facilitar vendas e organizar processos. Cada projeto começa com o entendimento da sua necessidade e uma proposta clara de escopo, prazo e investimento.
              </motion.p>

              {/* Oferta de boas-vindas */}
              <div className="mb-5 grid grid-cols-1 gap-3 sm:grid-cols-3">
                <div className="rounded-xl border border-[#dce4ec] bg-white px-4 py-3"><p className="text-sm font-extrabold text-[#15263B]">Projeto sob medida</p><p className="mt-1 text-xs leading-relaxed text-[#536579]">Solução pensada para sua necessidade real.</p></div>
                <div className="rounded-xl border border-[#dce4ec] bg-white px-4 py-3"><p className="text-sm font-extrabold text-[#15263B]">Escopo transparente</p><p className="mt-1 text-xs leading-relaxed text-[#536579]">Alinhamos entregas, prazo e investimento.</p></div>
                <div className="rounded-xl border border-[#dce4ec] bg-white px-4 py-3"><p className="text-sm font-extrabold text-[#15263B]">Atendimento próximo</p><p className="mt-1 text-xs leading-relaxed text-[#536579]">Conversa direta para definir o próximo passo.</p></div>
              </div>

              {/* Dual CTA Buttons */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.3 }}
                className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto"
              >
                <button
                  id="hero-quote-btn"
                  onClick={handleOpenQuoteGeneral}
                  className="flex items-center justify-center gap-2 bg-[#15263B] hover:bg-[#203a55] text-white font-bold py-4 px-8 rounded-xl transition-all shadow-[0_8px_24px_rgba(21,38,59,.18)] hover:shadow-[0_10px_28px_rgba(21,38,59,.22)] hover:-translate-y-0.5 duration-200 cursor-pointer text-sm tracking-wide"
                >
                  Solicitar Orçamento
                  <ArrowRight size={16} />
                </button>
                
                <button
                  id="hero-whatsapp-btn"
                  onClick={speakOnWhatsAppGeneral}
                  className="flex items-center justify-center gap-2 bg-white hover:bg-[#eef3f7] text-[#15263B] border border-[#cbd7e2] hover:border-[#1687B8]/50 font-bold py-4 px-8 rounded-xl transition-all duration-200 hover:-translate-y-0.5 cursor-pointer text-sm tracking-wide"
                >
                  <Phone size={15} className="fill-current" />
                  Falar no WhatsApp
                </button>
              </motion.div>

              {/* Authority proofs */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.8, delay: 0.4 }}
                className="flex flex-wrap items-center gap-x-8 gap-y-3 mt-12 border-t border-[#dce4ec] pt-8 w-full"
              >
                <div className="flex flex-col">
                  <span className="text-2xl font-black text-[#15263B] leading-none">Sob medida</span>
                  <span className="text-sm text-[#536579] mt-1 uppercase tracking-widest font-semibold">Soluções para sua realidade</span>
                </div>
                <div className="w-px h-8 bg-white/10 hidden sm:block" />
                <div className="flex flex-col">
                  <span className="text-2xl font-black text-[#15263B] leading-none">Ponta a ponta</span>
                  <span className="text-xs text-[#68798b] mt-1 uppercase tracking-widest font-semibold">Da ideia à publicação</span>
                </div>
                <div className="w-px h-8 bg-white/10 hidden sm:block" />
                <div className="flex flex-col">
                  <span className="text-2xl font-black text-[#28734c] leading-none">Próximo</span>
                  <span className="text-xs text-[#68798b] mt-1 uppercase tracking-widest font-semibold">Atendimento humanizado</span>
                </div>
              </motion.div>
            </div>

            {/* Premium device showcase: invite visitors to imagine their own digital presence */}
            <div className="relative lg:col-span-6">
              <motion.div
                initial={{ opacity: 0, y: 28, scale: 0.96 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                transition={{ duration: 0.85, delay: 0.25, ease: [0.2, 0.7, 0.2, 1] }}
                className="relative mx-auto w-full max-w-2xl"
              >
                <div className="absolute -inset-8 rounded-[3rem] bg-gradient-to-br from-[#1687B8]/15 via-transparent to-[#28734c]/15 blur-3xl" />
                <div className="relative rounded-[1.35rem] border-[5px] border-[#202a36] bg-[#0b1119] p-2 shadow-[0_35px_85px_rgba(21,38,59,.32)] sm:p-3">
                  <div className="overflow-hidden rounded-lg bg-[#f5f7fa]">
                    <div className="flex h-7 items-center gap-1.5 border-b border-[#dce4ec] bg-white px-3">
                      <span className="h-2 w-2 rounded-full bg-[#ef6a61]"/><span className="h-2 w-2 rounded-full bg-[#f2bd4d]"/><span className="h-2 w-2 rounded-full bg-[#62bf79]"/>
                      <div className="ml-3 flex-1 rounded-full bg-[#f0f3f6] px-3 py-1 text-[8px] text-[#8290a0]">www.seunegocio.com.br</div>
                    </div>
                    <div className="relative min-h-[240px] overflow-hidden bg-gradient-to-br from-[#101b2b] via-[#1b3348] to-[#101722] p-5 text-white sm:min-h-[310px] sm:p-8">
                      <div className="absolute -right-12 -top-12 h-48 w-48 rounded-full bg-[#1687B8]/25 blur-3xl"/>
                      <div className="relative flex items-center justify-between">
                        <div className="flex items-center gap-2 text-[9px] font-extrabold tracking-widest sm:text-xs"><span className="flex h-5 w-5 items-center justify-center rounded bg-white text-[#15263B]">S</span> SUA MARCA</div>
                        <div className="flex gap-3 text-[8px] text-[#c7d5e2] sm:text-[10px]"><span>Início</span><span>Serviços</span><span>Contato</span></div>
                      </div>
                      <div className="relative mt-8 grid grid-cols-[1.05fr_.95fr] items-center gap-3 sm:mt-12 sm:gap-6">
                        <div>
                          <span className="text-[8px] font-bold uppercase tracking-[.2em] text-[#8fd2f1] sm:text-[10px]">Presença digital profissional</span>
                          <h3 className="mt-2 text-xl font-extrabold leading-tight sm:text-3xl">Sua empresa merece <span className="text-[#79c8ed]">se destacar.</span></h3>
                          <p className="mt-2 max-w-[230px] text-[9px] leading-relaxed text-[#d2deea] sm:text-xs">Um site pensado para apresentar sua marca e transformar visitas em oportunidades.</p>
                          <span className="mt-4 inline-flex items-center gap-1 rounded-md bg-[#1687B8] px-3 py-2 text-[8px] font-bold sm:text-[10px]">Conhecer soluções <ArrowRight size={10}/></span>
                        </div>
                        <div className="rounded-xl border border-white/15 bg-white/10 p-2 backdrop-blur-sm sm:p-3">
                          <div className="aspect-[4/3] rounded-lg bg-gradient-to-br from-[#d7e6ef] via-[#9bb7c8] to-[#536f83] p-2 sm:p-3">
                            <div className="flex h-full flex-col justify-end rounded-md bg-gradient-to-t from-[#172c3c]/80 to-transparent p-2 text-white"><span className="text-[7px] uppercase tracking-widest sm:text-[9px]">Projeto • Loja • Marca</span><span className="mt-1 text-xs font-bold sm:text-lg">Feito para você.</span></div>
                          </div>
                          <div className="mt-2 grid grid-cols-3 gap-1"><div className="h-2 rounded bg-[#8fd2f1]/60"/><div className="h-2 rounded bg-white/20"/><div className="h-2 rounded bg-white/20"/></div>
                        </div>
                      </div>
                      <div className="relative mt-6 flex items-center gap-3 border-t border-white/10 pt-3 sm:mt-8"><span className="text-[8px] font-semibold text-[#c7d5e2] sm:text-[10px]">Design responsivo • Experiência intuitiva • Sua identidade</span><span className="ml-auto h-1.5 w-1.5 rounded-full bg-[#8bdc65]"/></div>
                    </div>
                  </div>
                </div>
                <div className="relative mx-auto -mt-2 h-3 w-[108%] -translate-x-[4%] rounded-b-xl bg-gradient-to-b from-[#c5ced7] via-[#778492] to-[#293541] shadow-[0_18px_25px_rgba(21,38,59,.22)] sm:h-4">
                  <div className="mx-auto h-1 w-1/5 rounded-b-lg bg-[#65717d]"/>
                </div>
                <motion.div animate={{ y: [0, -7, 0] }} transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }} className="absolute -bottom-1 right-0 w-[25%] min-w-[76px] max-w-[125px] rounded-[1.2rem] border-[4px] border-[#202a36] bg-[#0b1119] p-1 shadow-[0_18px_35px_rgba(21,38,59,.3)] sm:-bottom-5 sm:right-2">
                  <div className="overflow-hidden rounded-[.8rem] bg-[#f5f7fa]">
                    <div className="h-2 bg-[#15263B] sm:h-3"/><div className="bg-gradient-to-br from-[#15263B] to-[#1687B8] p-2 text-white sm:p-3"><span className="text-[6px] font-bold uppercase sm:text-[8px]">Sua loja online</span><p className="mt-1 text-[9px] font-extrabold leading-tight sm:text-xs">Sua marca. Seus produtos. Suas vendas.</p><div className="mt-2 h-8 rounded bg-white/15 sm:h-12"/></div><div className="grid grid-cols-2 gap-1 p-1"><div className="h-5 rounded bg-[#dce5ed] sm:h-8"/><div className="h-5 rounded bg-[#eaf4ee] sm:h-8"/></div>
                  </div>
                </motion.div>
                <div className="absolute -bottom-12 left-0 rounded-xl border border-[#dce4ec] bg-white/95 px-4 py-3 shadow-lg backdrop-blur sm:-bottom-14 sm:px-5"><p className="text-[10px] font-extrabold text-[#15263B] sm:text-xs">Seu próximo projeto começa aqui</p><p className="mt-1 text-[9px] text-[#536579] sm:text-[11px]">Sites e lojas virtuais sob medida</p></div>
              </motion.div>
            </div>
          </div>
        </div>
      </header>

      {/* Experiência interativa: imagine soluções digitais para diferentes segmentos */}
      <NextLevelSection onRequestProject={handleOpenSolutionQuote} />

      {/* 4. SEÇÃO DE SERVIÇOS (SERVICES SECTION) */}
      <section id="servicos" className="py-24 relative border-t border-[#dce4ec]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          
          {/* Section title header */}
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="text-xs font-extrabold uppercase tracking-widest text-[#1687B8] bg-[#1687B8]/10 px-4.5 py-1.5 rounded-full select-none">
              Nossos Serviços
            </span>
            <h2 id="service-section-title" className="text-3xl md:text-5xl font-extrabold tracking-tight text-[#15263B] mt-4 mb-4 select-none">
              Tecnologia pensada para a realidade do seu negócio
            </h2>
            <p className="text-base md:text-lg text-[#536579] leading-relaxed">
              Escolha o que seu negócio precisa hoje. A gente entende seu objetivo e desenvolve uma solução clara, profissional e preparada para crescer com você.
            </p>
          </div>

          {/* Service cards mesh grid */}
          <div id="service-grid" className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {SERVICES.map((service) => (
              <ServiceCard
                key={service.id}
                service={service}
                onSelect={handleOpenQuoteWithService}
              />
            ))}
          </div>

          {/* Quick extra consult notice */}
          <div className="mt-14 text-center">
            <p className="text-sm text-[#536579] select-none">
              Tem uma necessidade específica ou projeto de alta complexidade?{' '}
              <button
                onClick={handleOpenQuoteGeneral}
                className="text-[#1687B8] font-bold hover:underline transition-all cursor-pointer inline-flex items-center gap-1 focus:outline-none"
              >
                Solicite uma reunião de Diagnóstico Gratuito
                <ArrowUpRight size={14} className="stroke-[2]" />
              </button>
            </p>
          </div>

        </div>
      </section>

      {/* Exemplos visuais após apresentação dos serviços */}
      <ProjectShowcase onRequestProject={handleOpenSolutionQuote} />

      {/* Diagnóstico interativo — quiz de captação de leads */}
      <section id="diagnostico" className="relative border-y border-[#dce4ec] bg-[#15263B] py-20 md:py-24">
        <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
          <div className="absolute left-1/2 top-0 h-80 w-80 -translate-x-1/2 rounded-full bg-[#00befc]/10 blur-[120px]" />
        </div>
        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto mb-10 max-w-3xl text-center">
            <span className="inline-flex items-center gap-2 rounded-full border border-[#00befc]/20 bg-[#00befc]/10 px-4 py-2 text-[11px] font-extrabold uppercase tracking-[0.18em] text-[#126b91]">
              <Sparkles size={14} /> Diagnóstico gratuito
            </span>
            <h2 className="mt-5 text-3xl font-extrabold tracking-tight text-white sm:text-4xl md:text-5xl">
              Sua empresa está pronta para <span className="bg-gradient-to-r from-pop-blue to-pop-green bg-clip-text text-transparent">crescer?</span>
            </h2>
            <p className="mx-auto mt-4 max-w-2xl text-sm leading-relaxed text-[#e2eaf2] sm:text-base">
              Responda a algumas perguntas rápidas e descubra como a tecnologia pode ajudar seu negócio a ganhar organização, presença digital e novas oportunidades.
            </p>
          </div>

          <DiagnosticQuiz initialInterest={welcomeNeed} />
        </div>
      </section>

      {/* Solutions / Professional Packages and Guarantee Section */}
      <SolutionsSection
        onSelectSolution={handleOpenSolutionQuote}
        speakOnWhatsApp={speakOnWhatsAppGeneral}
      />

      {/* 5. SEÇÃO DE BENEFÍCIOS (BENEFITS SECTION) */}
      <section id="beneficios" className="py-24 relative border-t border-[#dce4ec] bg-[#eef2f6]">
        {/* Background light splash */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[70%] h-[70%] rounded-full bg-[#00befc]/2 blur-[150px] pointer-events-none" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            {/* Highlights Header */}
            <div className="lg:col-span-5 flex flex-col items-start">
              <span className="text-xs font-extrabold uppercase tracking-widest text-[#28734c] bg-[#28734c]/10 px-4 py-1.5 rounded-full select-none">
                Seus Diferenciais
              </span>
              <h2 id="benefits-section-title" className="text-3xl md:text-4xl lg:text-5xl font-extrabold tracking-tight text-[#15263B] mt-4 mb-6 leading-tight">
                Por que desenvolver com a Gencypop?
              </h2>
              <p className="text-[#536579] text-base leading-relaxed mb-8">
                Unimos excelência técnica, prazos transparentes e um design impecável focado no crescimento de negócios e atração orgânica de novos clientes.
              </p>
              
              <button
                id="benefits-cta-wa"
                onClick={speakOnWhatsAppGeneral}
                className="flex items-center gap-2 text-white bg-gradient-to-r from-pop-green to-[#359c12] hover:brightness-110 font-bold px-7 py-3.5 rounded-2xl transition-all shadow-[0_4px_20px_rgba(89,213,51,0.25)] cursor-pointer text-sm"
              >
                <Phone size={14} className="fill-current" />
                Conversar com a Gencypop
              </button>
            </div>

            {/* Benefits Matrix */}
            <div id="benefits-grid" className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-6">
              {BENEFITS.map((benefit, idx) => (
                <BenefitItem
                  key={benefit.id}
                  benefit={benefit}
                  index={idx}
                />
              ))}
            </div>

          </div>

        </div>
      </section>

      {/* Conteúdo semântico de serviços para buscas orgânicas */}
      <SEOServiceSection />

      {/* FAQ de decisão: responde objeções e explica escopo com transparência */}
      <DecisionFAQ onRequestProject={handleOpenQuoteGeneral} />

      {/* 7. COMO TRABALHAMOS */}
      <section id="depoimentos" className="py-24 relative border-t border-[#dce4ec] bg-[#eef2f6]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center max-w-3xl mx-auto mb-14">
            <span className="text-xs font-extrabold uppercase tracking-widest text-[#126b91] bg-[#1687B8]/10 px-4 py-1.5 rounded-full">Nosso processo</span>
            <h2 className="text-3xl md:text-5xl font-extrabold tracking-tight text-[#15263B] mt-4 mb-4">Clareza em cada etapa do projeto</h2>
            <p className="text-sm md:text-base text-[#536579]">Você acompanha a evolução da solução desde a primeira conversa até a publicação.</p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {[
              { number: '01', title: 'Entendimento', description: 'Conhecemos sua empresa, seus desafios e o resultado que você espera alcançar.' },
              { number: '02', title: 'Planejamento', description: 'Definimos escopo, prioridades, investimento e prazos antes de começar.' },
              { number: '03', title: 'Desenvolvimento', description: 'Construímos a solução com acompanhamento e validações ao longo do caminho.' },
              { number: '04', title: 'Entrega', description: 'Apresentamos o projeto, orientamos a utilização e alinhamos o suporte.' }
            ].map((step) => (
              <div key={step.number} className="rounded-2xl border border-[#dce4ec] bg-white p-6 shadow-sm hover:border-[#1687B8]/30 hover:bg-[#f9fbfd] transition-all">
                <span className="text-sm font-black tracking-widest text-[#00befc]">{step.number}</span>
                <h3 className="mt-5 text-lg font-bold text-[#15263B]">{step.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-[#536579]">{step.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 8. CTA FINAL */}
      <section className="py-20 relative overflow-hidden border-t border-[#dce4ec] bg-gradient-to-b from-[#15263B] to-[#203a55]">
        {/* Colorful glowing spot decorations */}
        <div className="absolute -top-24 left-1/2 -translate-x-1/2 w-96 h-96 rounded-full bg-pop-blue/10 blur-[100px] pointer-events-none" />
        <div className="absolute bottom-0 right-0 w-80 h-80 rounded-full bg-pop-green/5 blur-[120px] pointer-events-none" />

        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="glass-effect p-8 md:p-14 rounded-3xl glow-card shadow-2xl flex flex-col items-center"
          >
            <span className="text-xs font-extrabold uppercase tracking-widest text-transparent bg-clip-text bg-gradient-to-r from-pop-blue via-pop-green to-pop-orange bg-white/5 h-auto px-4 py-1.5 rounded-full border border-white/5 mb-6 select-none">
              Vamos construir o próximo passo
            </span>
            
            <h2 id="final-cta-title" className="text-3xl md:text-5xl font-extrabold tracking-tight text-white leading-tight mb-4 max-w-3xl">
              Sua próxima ideia pode se tornar uma solução digital.
            </h2>
            
            <p className="text-base md:text-lg text-[#e2eaf2] max-w-2xl leading-relaxed mb-8">
              Conte o que sua empresa precisa. Vamos entender o cenário e indicar um caminho possível.
            </p>

            <button
              id="final-cta-btn"
              onClick={speakOnWhatsAppGeneral}
              className="flex items-center gap-2 bg-[#28734c] hover:bg-[#205d3d] text-white font-extrabold py-4 px-10 rounded-2xl duration-200 transition-all text-sm tracking-wide shadow-[0_4px_20px_rgba(21,38,59,0.22)] hover:-translate-y-0.5 cursor-pointer"
            >
              <Phone size={15} className="fill-current" />
              Falar no WhatsApp
            </button>
          </motion.div>

        </div>
      </section>

      {/* 9. RODAPÉ (FOOTER) */}
      <footer id="contato" className="bg-[#05070a] pt-16 pb-12 border-t border-[#dce4ec] relative z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-10 lg:gap-8 mb-12">
            
            {/* Logo and brief company summary */}
            <div className="col-span-1 md:col-span-1">
              <Logo iconSize={32} />
              <p className="text-xs text-gray-400 mt-4 leading-relaxed">
                Desenvolvimento de sites, lojas virtuais, sistemas e automações digitais sob medida para empresas e profissionais.
              </p>
              
              <div className="mt-6 inline-flex items-center gap-2 rounded-full border border-[#59d533]/20 bg-[#59d533]/[0.06] px-3 py-2 text-[11px] font-semibold text-gray-300">
                <span className="h-2 w-2 rounded-full bg-[#59d533] shadow-[0_0_12px_rgba(89,220,101,.7)]" />
                Atendimento comercial pelo WhatsApp
              </div>
            </div>

            {/* Quick Links Column */}
            <div>
              <h6 className="text-[11px] font-extrabold uppercase tracking-widest text-[#7fc4e3] mb-4">
                Links Rápidos
              </h6>
              <ul className="space-y-3 font-medium text-xs">
                <li>
                  <a href="#inicio" className="text-[#c5d0dc] hover:text-white transition-colors">Início</a>
                </li>
                <li>
                  <a href="#servicos" className="text-gray-400 hover:text-white transition-colors">Serviços</a>
                </li>
                <li>
                  <a href="#exemplos" className="text-gray-400 hover:text-white transition-colors">Exemplos de soluções</a>
                </li>
                <li>
                  <a href="#beneficios" className="text-gray-400 hover:text-white transition-colors">Diferenciais</a>
                </li>
                <li>
                  <a href="#depoimentos" className="text-gray-400 hover:text-white transition-colors">Nosso processo</a>
                </li>
              </ul>
            </div>

            {/* Links SEO de serviços */}
            <div>
              <h6 className="text-[11px] font-extrabold uppercase tracking-widest text-[#00befc] mb-4">Serviços por busca</h6>
              <ul className="space-y-3 font-medium text-xs text-gray-400">
                <li><a href="/agencia-digital-goias/" className="hover:text-white">Agência Digital em Goiás</a></li>
                <li><a href="/criacao-de-sites-goiania/" className="hover:text-white">Criação de Sites em Goiânia</a></li>
                <li><a href="/sites-profissionais-para-empresas/" className="hover:text-white">Sites para Empresas</a></li>
                <li><a href="/desenvolvimento-de-sistemas-personalizados/" className="hover:text-white">Sistemas Personalizados</a></li>
                <li><a href="/desenvolvimento-de-loja-virtual/" className="hover:text-white">Loja Virtual e E-commerce</a></li>
                <li><a href="/criacao-de-landing-pages/" className="hover:text-white">Landing Pages</a></li>
                <li><a href="/automacao-digital-para-empresas/" className="hover:text-white">Automação Digital</a></li>
              </ul>
            </div>

            {/* Solutions list columns */}
            <div>
              <h6 className="text-[11px] font-extrabold uppercase tracking-widest text-[#8bdc65] mb-4">
                Nossas Soluções
              </h6>
              <ul className="space-y-3 font-medium text-xs text-gray-400">
                <li>Sites Institucionais</li>
                <li>Lojas Virtuais (E-commerce)</li>
                <li>Landing Pages de Alta Conversão</li>
                <li>Automação de Processos</li>
                <li>Integrações com IA (Ex: Chatbots)</li>
              </ul>
            </div>

            {/* Contact details */}
            <div className="flex flex-col items-start gap-3">
              <h6 className="text-[11px] font-extrabold uppercase tracking-widest text-[#f6b94b] mb-4">
                Contato Comercial
              </h6>
              <a
                href="https://api.whatsapp.com/send?phone=5562999977530"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 group text-sm font-semibold text-white hover:text-[#59d533] duration-150 transition-all cursor-pointer"
              >
                <div className="p-2.5 rounded-lg bg-white/5 border border-white/5 group-hover:bg-[#59d533]/10 transition-colors">
                  <Phone size={15} />
                </div>
                <span>(62) 99997-7530</span>
              </a>

              <a
                href="mailto:gencypop.suporteaocliente@gmail.com"
                className="flex items-center gap-2 group text-sm font-semibold text-white hover:text-[#00befc] duration-150 transition-all cursor-pointer mt-1"
              >
                <div className="p-2.5 rounded-lg bg-white/5 border border-white/5 group-hover:bg-[#00befc]/10 transition-colors">
                  <Mail size={15} />
                </div>
                <span className="break-all text-xs">gencypop.suporteaocliente@gmail.com</span>
              </a>

              <p className="mt-2 max-w-xs text-xs leading-relaxed text-[#aab7c5]">
                Entre em contato para conversar sobre escopo, prazos e próximos passos do seu projeto.
              </p>
            </div>

          </div>

          {/* Bottom Copyright declaration */}
          <div className="border-t border-[#dce4ec] pt-8 mt-8 flex flex-col md:flex-row items-center justify-between text-[11px] text-gray-500">
            <p className="select-none text-center md:text-left">
              © GENCYPOP — Todos os direitos reservados.
            </p>
            
            <p className="mt-2 md:mt-0 select-none text-center md:text-right">
              Desenvolvido com excelência tecnológica premium.
            </p>
          </div>

        </div>
      </footer>

      {welcomeOpen && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-[#07111b]/75 p-4 backdrop-blur-md"
          role="dialog"
          aria-modal="true"
          aria-labelledby="entry-cta-title"
          onClick={(event) => { if (event.target === event.currentTarget) setWelcomeOpen(false); }}
        >
          <motion.div
            initial={{ opacity: 0, y: 22, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.35 }}
            className="relative w-full max-w-lg max-h-[88vh] overflow-y-auto rounded-2xl border border-[#dce4ec] bg-white p-5 shadow-[0_30px_100px_rgba(0,0,0,.4)] sm:p-6"
          >
            <button type="button" onClick={() => setWelcomeOpen(false)} aria-label="Fechar janela" className="absolute right-3 top-3 z-20 flex h-11 w-11 items-center justify-center rounded-full border border-[#cbd7e2] bg-white text-3xl font-bold leading-none text-[#15263B] shadow-md hover:bg-[#eef2f6] focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#1687B8]/40">×</button>
            <span className="inline-flex items-center gap-2 rounded-full bg-[#1687B8]/10 px-3 py-1.5 text-[10px] font-extrabold uppercase tracking-widest text-[#126b91]"><Sparkles size={13}/> Gencypop • Soluções digitais</span>
            <h2 id="entry-cta-title" className="mt-4 pr-12 text-2xl font-extrabold leading-tight text-[#15263B] sm:text-3xl">O que sua empresa precisa hoje?</h2>
            <p className="mt-2 text-sm leading-relaxed text-[#536579]">Escolha uma opção para personalizar seu diagnóstico. No final, você poderá enviar suas respostas para conversar com a Gencypop pelo WhatsApp.</p>
            <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2">
              {[{label:'Um site profissional',value:'site'},{label:'Uma loja virtual',value:'loja'},{label:'Um sistema para minha empresa',value:'sistema'},{label:'Automatizar processos',value:'automacao'},{label:'Tenho uma ideia, preciso de orientação',value:'orientacao'}].map((item) => (
                <button type="button" key={item.value} aria-pressed={welcomeNeed === item.value} onClick={() => setWelcomeNeed(item.value)} className={"rounded-xl border px-4 py-3 text-left text-sm font-bold transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1687B8] " + (welcomeNeed === item.value ? "border-[#1687B8] bg-[#1687B8]/10 text-[#126b91]" : "border-[#dce4ec] bg-[#f8fafc] text-[#263b50] hover:border-[#1687B8]/50")}>{item.label}</button>
              ))}
            </div>
            <button type="button" disabled={!welcomeNeed} onClick={goToDiagnostic} className="mt-6 flex w-full items-center justify-center gap-2 rounded-xl bg-[#15263B] px-6 py-4 text-sm font-extrabold text-white shadow-lg transition hover:-translate-y-0.5 hover:bg-[#203a55] disabled:cursor-not-allowed disabled:opacity-40">Continuar para o diagnóstico <ArrowRight size={17}/></button>
            <button type="button" onClick={() => setWelcomeOpen(false)} className="mt-3 w-full py-2 text-xs font-semibold text-[#68798b] hover:text-[#15263B]">Agora não, quero conhecer o site</button>
            <p className="mt-4 text-center text-[10px] text-[#8290a0]">Diagnóstico gratuito • Sem compromisso • Atendimento pelo WhatsApp</p>
          </motion.div>
        </div>
      )}

      {/* Render Quote Modal overlay element */}
      <SolutionToast suppressed={welcomeOpen || modalOpen} onExplore={() => document.getElementById('servicos')?.scrollIntoView({ behavior: 'smooth', block: 'start' })} />

      <QuoteModal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        selectedService={selectedService}
      />

      <a href={`https://api.whatsapp.com/send?phone=5562999977530&text=${encodeURIComponent('Olá! Gostaria de conversar sobre uma solução digital para minha empresa.')}`} target="_blank" rel="noopener noreferrer" className="fixed bottom-4 right-4 z-50 flex items-center gap-3 rounded-full bg-[#1f9d55] px-5 py-3.5 text-white shadow-[0_8px_30px_rgba(31,157,85,.35)] transition hover:-translate-y-1 hover:bg-[#187c43] focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#1f9d55]/30"><MessageCircle size={22}/><span className="text-left"><span className="block text-sm font-extrabold">Pedir orientação</span><span className="block text-[10px] font-semibold">Converse sobre seu projeto</span></span></a>
    </div>
  );
}
