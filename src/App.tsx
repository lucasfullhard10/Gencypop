import { useState } from 'react';
import { motion } from 'motion/react';
import {
  ArrowRight,
  Phone,
  Sparkles,
  ArrowUpRight,
  Linkedin,
  Instagram,
  Facebook,
  Mail
} from 'lucide-react';

import { SERVICES, BENEFITS, PROJECTS } from './data';
import { Service } from './types';
import { Logo } from './components/Logo';
import { Navbar } from './components/Navbar';
import { ServiceCard } from './components/ServiceCard';
import { BenefitItem } from './components/BenefitItem';
import { PortfolioCard } from './components/PortfolioCard';
import { QuoteModal } from './components/QuoteModal';
import { AnimatedBackground } from './components/AnimatedBackground';
import { SolutionsSection } from './components/SolutionsSection';

export default function App() {
  const [modalOpen, setModalOpen] = useState(false);
  const [selectedService, setSelectedService] = useState<Service | null>(null);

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
    const rawMsg = 'Olá! Acessei o site da Gency Pop e gostaria de solicitar um orçamento para alavancar meu negócio no digital.';
    const url = `https://api.whatsapp.com/send?phone=5562999977530&text=${encodeURIComponent(rawMsg)}`;
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  return (
    <div className="min-h-screen bg-[#0a0c10] text-[#f3f4f6] relative overflow-hidden font-sans">
      
      {/* Dynamic Animated Particle Fields & Color Bloom Background */}
      <AnimatedBackground />

      {/* 2. Top Header Navigation */}
      <Navbar onOpenQuote={handleOpenQuoteGeneral} />

      {/* 3. HERO SECTION */}
      <header id="inicio" className="relative pt-32 pb-20 md:pt-40 md:pb-28 lg:pt-48 lg:pb-36 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
            
            {/* Hero Text Frame */}
            <div className="lg:col-span-7 flex flex-col items-start text-left">
              {/* Floating intro badge */}
              <motion.div
                initial={{ opacity: 0, y: -15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
                className="flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 hover:border-white/20 transition-all duration-300 backdrop-blur-md mb-6 hover:shadow-[0_0_15px_rgba(255,255,255,0.05)] cursor-pointer select-none"
              >
                <Sparkles size={14} className="text-[#00befc] animate-spin-pulse" />
                <span className="text-[11px] font-bold text-gray-200 tracking-widest uppercase">
                  ESTRATÉGIA • DESIGN • TECNOLOGIA
                </span>
              </motion.div>

              {/* Dynamic Heading */}
              <motion.h1
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.1 }}
                className="text-4xl sm:text-5xl md:text-6xl font-extrabold tracking-tight text-white leading-[1.1] mb-6"
              >
                Tecnologia que transforma{' '}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-pop-blue via-pop-green to-pop-orange drop-shadow-sm">
                  ideias em soluções para sua empresa
                </span>
              </motion.h1>

              {/* Subtitle */}
              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.2 }}
                className="text-base sm:text-lg md:text-xl text-gray-300 font-medium leading-relaxed max-w-2xl mb-8"
              >
                Criamos experiências digitais, lojas virtuais e sistemas sob medida para organizar processos, fortalecer sua marca e abrir novos caminhos para o seu negócio.
              </motion.p>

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
                  className="flex items-center justify-center gap-2 bg-gradient-to-r from-pop-blue to-[#0072b5] text-white font-bold py-4 px-8 rounded-2xl transition-all shadow-[0_4px_25px_rgba(0,190,252,0.3)] hover:shadow-[0_4px_35px_rgba(0,190,252,0.5)] hover:brightness-110 hover:-translate-y-0.5 duration-200 cursor-pointer text-sm tracking-wide"
                >
                  Solicitar Orçamento
                  <ArrowRight size={16} />
                </button>
                
                <button
                  id="hero-whatsapp-btn"
                  onClick={speakOnWhatsAppGeneral}
                  className="flex items-center justify-center gap-2 bg-[#111622] hover:bg-[#161d2d] text-[#59d533] border border-white/10 hover:border-[#59d533]/40 font-bold py-4 px-8 rounded-2xl transition-all duration-200 hover:-translate-y-0.5 cursor-pointer text-sm tracking-wide"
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
                className="flex flex-wrap items-center gap-x-8 gap-y-3 mt-12 border-t border-white/5 pt-8 w-full"
              >
                <div className="flex flex-col">
                  <span className="text-2xl font-black text-white leading-none">Sob medida</span>
                  <span className="text-xs text-gray-400 mt-1 uppercase tracking-widest font-semibold">Soluções para sua realidade</span>
                </div>
                <div className="w-px h-8 bg-white/10 hidden sm:block" />
                <div className="flex flex-col">
                  <span className="text-2xl font-black text-white leading-none">Ponta a ponta</span>
                  <span className="text-xs text-gray-400 mt-1 uppercase tracking-widest font-semibold">Da ideia à publicação</span>
                </div>
                <div className="w-px h-8 bg-white/10 hidden sm:block" />
                <div className="flex flex-col">
                  <span className="text-2xl font-black text-[#59d533] leading-none">Próximo</span>
                  <span className="text-xs text-gray-400 mt-1 uppercase tracking-widest font-semibold">Atendimento humanizado</span>
                </div>
              </motion.div>
            </div>

            {/* Visual representation of the agency's development process */}
            <div className="relative lg:col-span-5">
              <motion.div
                initial={{ opacity: 0, scale: 0.9, rotate: 1 }}
                animate={{ opacity: 1, scale: 1, rotate: 0 }}
                transition={{ duration: 0.7 }}
                className="glow-card relative mx-auto w-full max-w-[560px] overflow-hidden rounded-3xl border border-white/10 bg-[#07090d] p-2 shadow-2xl"
              >
                <div aria-hidden="true" className="flex h-9 items-center justify-between px-3 select-none">
                  <div className="flex items-center gap-1.5">
                    <span className="h-2.5 w-2.5 rounded-full bg-red-500/80" />
                    <span className="h-2.5 w-2.5 rounded-full bg-yellow-500/80" />
                    <span className="h-2.5 w-2.5 rounded-full bg-green-500/80" />
                  </div>
                  <span className="font-mono text-[9px] tracking-wider text-gray-500">GENCYPOP.COM.BR</span>
                </div>

                <div className="relative aspect-video overflow-hidden rounded-2xl border border-white/8">
                  <img
                    src="/images/agency/gencypop-development-process.jpg"
                    alt="Processo de desenvolvimento da GencyPop, do wireframe e código até a interface e publicação do produto digital."
                    width={1280}
                    height={720}
                    fetchPriority="high"
                    decoding="sync"
                    className="h-full w-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#05070a]/90 via-transparent to-transparent" />
                  <div className="absolute inset-x-4 bottom-4 flex items-end justify-between gap-4">
                    <div>
                      <p className="text-[9px] font-extrabold uppercase tracking-[0.2em] text-[#59d533]">Processo completo</p>
                      <p className="mt-1 text-sm font-bold text-white sm:text-base">Da ideia ao produto publicado</p>
                    </div>
                    <span className="hidden rounded-full border border-[#00befc]/25 bg-[#00befc]/10 px-3 py-1.5 text-[9px] font-bold uppercase tracking-wider text-[#00befc] sm:block">
                      Sites • Sistemas • IA
                    </span>
                  </div>
                </div>
              </motion.div>
            </div>

          </div>
        </div>
      </header>

      {/* Diagnóstico interativo — quiz de captação de leads */}
      <section id="diagnostico" className="relative border-y border-white/10 bg-[#080d14] py-20 md:py-24">
        <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
          <div className="absolute left-1/2 top-0 h-80 w-80 -translate-x-1/2 rounded-full bg-[#00befc]/10 blur-[120px]" />
        </div>
        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto mb-10 max-w-3xl text-center">
            <span className="inline-flex items-center gap-2 rounded-full border border-[#00befc]/20 bg-[#00befc]/10 px-4 py-2 text-[11px] font-extrabold uppercase tracking-[0.18em] text-[#00befc]">
              <Sparkles size={14} /> Diagnóstico gratuito
            </span>
            <h2 className="mt-5 text-3xl font-extrabold tracking-tight text-white sm:text-4xl md:text-5xl">
              Sua empresa está pronta para <span className="bg-gradient-to-r from-pop-blue to-pop-green bg-clip-text text-transparent">crescer?</span>
            </h2>
            <p className="mx-auto mt-4 max-w-2xl text-sm leading-relaxed text-gray-300 sm:text-base">
              Responda a algumas perguntas rápidas e descubra como a tecnologia pode ajudar seu negócio a ganhar organização, presença digital e novas oportunidades.
            </p>
          </div>

          <div className="mx-auto max-w-5xl overflow-hidden rounded-3xl border border-white/10 bg-[#0d121b] shadow-[0_25px_90px_rgba(0,0,0,0.4)]">
            <div className="flex flex-col gap-3 border-b border-white/10 px-5 py-4 sm:flex-row sm:items-center sm:justify-between sm:px-7">
              <div>
                <p className="text-sm font-bold text-white">Diagnóstico empresarial Gencypop</p>
                <p className="mt-1 text-xs text-gray-400">Leva poucos minutos. Sem compromisso.</p>
              </div>
              <span className="w-fit rounded-full border border-[#59d533]/20 bg-[#59d533]/10 px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-[#78e957]">Gratuito</span>
            </div>
            <iframe
              src="https://gencypop-diagnostico-lucas-miranda-s-projects1.vercel.app"
              title="Quiz de diagnóstico empresarial da Gencypop"
              className="block w-full bg-[#0a0c10]"
              style={{ height: "min(1050px, 125vh)", minHeight: "760px", border: 0 }}
              loading="lazy"
              referrerPolicy="strict-origin-when-cross-origin"
              allow="clipboard-write"
            />
          </div>

          <p className="mx-auto mt-5 max-w-3xl text-center text-xs leading-relaxed text-gray-500">
            Se o formulário não carregar no seu navegador, <a href="https://gencypop-diagnostico-lucas-miranda-s-projects1.vercel.app" target="_blank" rel="noopener noreferrer" className="font-semibold text-[#00befc] underline underline-offset-4 hover:text-white">abra o diagnóstico em uma nova janela</a>.
          </p>
        </div>
      </section>

      {/* 4. SEÇÃO DE SERVIÇOS (SERVICES SECTION) */}
      <section id="servicos" className="py-24 relative border-t border-white/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          
          {/* Section title header */}
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="text-xs font-extrabold uppercase tracking-widest text-[#00befc] bg-[#00befc]/10 px-4.5 py-1.5 rounded-full select-none">
              Nossos Serviços
            </span>
            <h2 id="service-section-title" className="text-3xl md:text-5xl font-extrabold tracking-tight text-white mt-4 mb-4 select-none">
              Tecnologia pensada para a realidade do seu negócio
            </h2>
            <p className="text-base md:text-lg text-gray-400 leading-relaxed">
              Do primeiro planejamento à publicação: soluções digitais funcionais, bem construídas e preparadas para acompanhar a evolução da sua empresa.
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
            <p className="text-sm text-gray-400 select-none">
              Tem uma necessidade específica ou projeto de alta complexidade?{' '}
              <button
                onClick={handleOpenQuoteGeneral}
                className="text-[#00befc] font-bold hover:underline transition-all cursor-pointer inline-flex items-center gap-1 focus:outline-none"
              >
                Solicite uma reunião de Diagnóstico Gratuito
                <ArrowUpRight size={14} className="stroke-[2]" />
              </button>
            </p>
          </div>

        </div>
      </section>

      {/* Solutions / Professional Packages and Guarantee Section */}
      <SolutionsSection
        onSelectSolution={handleOpenSolutionQuote}
        speakOnWhatsApp={speakOnWhatsAppGeneral}
      />

      {/* 5. SEÇÃO DE BENEFÍCIOS (BENEFITS SECTION) */}
      <section id="beneficios" className="py-24 relative border-t border-white/5 bg-[#080b0f]">
        {/* Background light splash */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[70%] h-[70%] rounded-full bg-[#00befc]/2 blur-[150px] pointer-events-none" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            {/* Highlights Header */}
            <div className="lg:col-span-5 flex flex-col items-start">
              <span className="text-xs font-extrabold uppercase tracking-widest text-pop-green bg-[#59d533]/10 px-4 py-1.5 rounded-full select-none">
                Seus Diferenciais
              </span>
              <h2 id="benefits-section-title" className="text-3xl md:text-4xl lg:text-5xl font-extrabold tracking-tight text-white mt-4 mb-6 leading-tight">
                Por que desenvolver com a Gencypop?
              </h2>
              <p className="text-gray-400 text-base leading-relaxed mb-8">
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

      {/* 6. PORTFÓLIO SECTION */}
      <section id="portfolio" className="py-24 relative border-t border-white/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-16">
            <div>
              <span className="text-xs font-extrabold uppercase tracking-widest text-pop-orange bg-pop-orange/10 px-4.5 py-1.5 rounded-full select-none">
                Estudo de Casos
              </span>
              <h2 id="portfolio-section-title" className="text-3xl md:text-5xl font-extrabold tracking-tight text-white mt-4 leading-none select-none">
                Projetos demonstrativos e experiências digitais
              </h2>
            </div>
            <p className="text-gray-400 text-sm md:text-base max-w-md leading-relaxed mt-4 md:mt-0">
              Explore alguns projetos demonstrativos e conceitos desenvolvidos para apresentar possibilidades de design, navegação e funcionalidades. Cada solução real é planejada conforme o contexto do cliente.
            </p>
          </div>

          <div id="portfolio-grid" className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-10">
            {PROJECTS.map((project) => (
              <PortfolioCard
                key={project.id}
                project={project}
                onOpenQuote={handleOpenQuoteGeneral}
              />
            ))}
          </div>

        </div>
      </section>

      {/* 7. COMO TRABALHAMOS */}
      <section id="depoimentos" className="py-24 relative border-t border-white/5 bg-[#080b0f]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center max-w-3xl mx-auto mb-14">
            <span className="text-xs font-extrabold uppercase tracking-widest text-pop-blue bg-[#00befc]/10 px-4 py-1.5 rounded-full">Nosso processo</span>
            <h2 className="text-3xl md:text-5xl font-extrabold tracking-tight text-white mt-4 mb-4">Clareza em cada etapa do projeto</h2>
            <p className="text-sm md:text-base text-gray-400">Você acompanha a evolução da solução desde a primeira conversa até a publicação.</p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {[
              { number: '01', title: 'Entendimento', description: 'Conhecemos sua empresa, seus desafios e o resultado que você espera alcançar.' },
              { number: '02', title: 'Planejamento', description: 'Definimos escopo, prioridades, investimento e prazos antes de começar.' },
              { number: '03', title: 'Desenvolvimento', description: 'Construímos a solução com acompanhamento e validações ao longo do caminho.' },
              { number: '04', title: 'Entrega', description: 'Apresentamos o projeto, orientamos a utilização e alinhamos o suporte.' }
            ].map((step) => (
              <div key={step.number} className="rounded-2xl border border-white/10 bg-white/[0.025] p-6 hover:border-[#00befc]/30 hover:bg-white/[0.04] transition-all">
                <span className="text-sm font-black tracking-widest text-[#00befc]">{step.number}</span>
                <h3 className="mt-5 text-lg font-bold text-white">{step.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-gray-400">{step.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 8. CTA FINAL */}
      <section className="py-20 relative overflow-hidden border-t border-white/5 bg-gradient-to-b from-[#0a0c10] to-[#0d121c]">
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
              Fórmula do Sucesso
            </span>
            
            <h2 id="final-cta-title" className="text-3xl md:text-5xl font-extrabold tracking-tight text-white leading-tight mb-4 max-w-3xl">
              Pronto para levar sua empresa para outro nível?
            </h2>
            
            <p className="text-base md:text-lg text-gray-300 max-w-2xl leading-relaxed mb-8">
              Solicite um orçamento sem compromisso e descubra como podemos transformar sua presença digital.
            </p>

            <button
              id="final-cta-btn"
              onClick={speakOnWhatsAppGeneral}
              className="flex items-center gap-2 bg-[#59d533] hover:bg-[#49bf26] text-white font-extrabold py-4 px-10 rounded-2xl duration-200 transition-all text-sm tracking-wide shadow-[0_4px_25px_rgba(89,213,51,0.3)] hover:shadow-[0_4px_35px_rgba(89,213,51,0.5)] hover:-translate-y-0.5 cursor-pointer"
            >
              <Phone size={15} className="fill-current" />
              Falar no WhatsApp
            </button>
          </motion.div>

        </div>
      </section>

      {/* 9. RODAPÉ (FOOTER) */}
      <footer id="contato" className="bg-[#05070a] pt-16 pb-12 border-t border-white/5 relative z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="grid grid-cols-1 md:grid-cols-4 gap-10 md:gap-8 mb-12">
            
            {/* Logo and brief company summary */}
            <div className="col-span-1 md:col-span-1">
              <Logo iconSize={32} />
              <p className="text-xs text-gray-400 mt-4 leading-relaxed">
                Desenvolvimento de sites, lojas virtuais, sistemas e automações digitais sob medida para empresas e profissionais.
              </p>
              
              {/* Social Media Link Icons */}
              <div className="flex items-center gap-4 mt-6">
                <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-white transition-colors" aria-label="Ir para Instagram">
                  <Instagram size={18} />
                </a>
                <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-white transition-colors" aria-label="Ir para Facebook">
                  <Facebook size={18} />
                </a>
                <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-white transition-colors" aria-label="Ir para LinkedIn">
                  <Linkedin size={18} />
                </a>
              </div>
            </div>

            {/* Quick Links Column */}
            <div>
              <h6 className="text-[11px] font-extrabold uppercase tracking-widest text-[#00befc] mb-4">
                Links Rápidos
              </h6>
              <ul className="space-y-3 font-medium text-xs">
                <li>
                  <a href="#inicio" className="text-gray-400 hover:text-white transition-colors">Início</a>
                </li>
                <li>
                  <a href="#servicos" className="text-gray-400 hover:text-white transition-colors">Serviços</a>
                </li>
                <li>
                  <a href="#portfolio" className="text-gray-400 hover:text-white transition-colors">Portfólio Casos</a>
                </li>
                <li>
                  <a href="#beneficios" className="text-gray-400 hover:text-white transition-colors">Diferenciais</a>
                </li>
                <li>
                  <a href="#depoimentos" className="text-gray-400 hover:text-white transition-colors">Depoimentos</a>
                </li>
              </ul>
            </div>

            {/* Solutions list columns */}
            <div>
              <h6 className="text-[11px] font-extrabold uppercase tracking-widest text-pop-green mb-4">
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
              <h6 className="text-[11px] font-extrabold uppercase tracking-widest text-pop-orange mb-4">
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

              <div className="text-xs text-gray-400 leading-relaxed mt-2 select-none">
                <span className="block font-bold text-gray-300">Horário de Atendimento:</span>
                Segunda a Sábado - 08h às 20h
              </div>
            </div>

          </div>

          {/* Bottom Copyright declaration */}
          <div className="border-t border-white/5 pt-8 mt-8 flex flex-col md:flex-row items-center justify-between text-[11px] text-gray-500">
            <p className="select-none text-center md:text-left">
              © GENCYPOP — Todos os direitos reservados.
            </p>
            
            <p className="mt-2 md:mt-0 select-none text-center md:text-right">
              Desenvolvido com excelência tecnológica premium.
            </p>
          </div>

        </div>
      </footer>

      {/* Render Quote Modal overlay element */}
      <QuoteModal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        selectedService={selectedService}
      />

    </div>
  );
}
