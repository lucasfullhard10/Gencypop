import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ArrowRight, Building2, ShoppingBag, Utensils, Truck, BriefcaseBusiness, Check, Sparkles } from 'lucide-react';

const segments = [
  {
    id: 'comercio', label: 'Loja ou comércio', icon: ShoppingBag,
    eyebrow: 'Vitrine digital + gestão', image: 'https://images.unsplash.com/photo-1556740738-b6a63e27c4df?auto=format&fit=crop&w=1400&q=85',
    title: 'Seus produtos, sua marca, novas possibilidades.',
    description: 'Uma loja online para apresentar seu catálogo, receber pedidos e facilitar a jornada de compra.',
    features: ['Catálogo de produtos', 'Pedidos online', 'Painel de gestão'],
    preview: 'LOJA ONLINE', previewTitle: 'Sua vitrine aberta\n todos os dias', previewDetail: 'Produtos • Coleções • Pedidos',
    accent: '#1687B8',
  },
  {
    id: 'gastronomia', label: 'Restaurante ou delivery', icon: Utensils,
    eyebrow: 'Cardápio digital + pedidos', image: 'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&w=1400&q=85',
    title: 'Deixe seu cardápio fácil de encontrar e pedir.',
    description: 'Uma experiência digital com seus pratos, informações e caminho simples para o cliente fazer o pedido.',
    features: ['Cardápio digital', 'Pedidos pelo WhatsApp', 'Informações e horários'],
    preview: 'CARDÁPIO DIGITAL', previewTitle: 'Seu sabor merece\n uma boa vitrine', previewDetail: 'Pratos • Combos • Pedidos',
    accent: '#28734c',
  },
  {
    id: 'logistica', label: 'Transportes e logística', icon: Truck,
    eyebrow: 'Sistema + organização', image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1400&q=85',
    title: 'Transforme controles manuais em processos claros.',
    description: 'Sistemas personalizados para centralizar informações, acompanhar operações e reduzir tarefas repetitivas.',
    features: ['Painel operacional', 'Controle de registros', 'Relatórios personalizados'],
    preview: 'SISTEMA DE GESTÃO', previewTitle: 'Sua operação\n em um só lugar', previewDetail: 'Indicadores • Registros • Controle',
    accent: '#4266a8',
  },
  {
    id: 'servicos', label: 'Prestadores de serviços', icon: BriefcaseBusiness,
    eyebrow: 'Site profissional + contatos', image: 'https://images.unsplash.com/photo-1460925895917-af 或?auto=format&fit=crop&w=1400&q=85',
    title: 'Apresente seu trabalho com confiança.',
    description: 'Um site profissional para explicar seus serviços, mostrar diferenciais e facilitar o contato de novos clientes.',
    features: ['Apresentação profissional', 'Serviços e diferenciais', 'Contato direto'],
    preview: 'SITE PROFISSIONAL', previewTitle: 'Seu trabalho\n merece destaque', previewDetail: 'Sobre • Serviços • Contato',
    accent: '#7453a6',
  },
  {
    id: 'empresa', label: 'Empresa ou escritório', icon: Building2,
    eyebrow: 'Presença digital + automação', image: 'https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=1400&q=85',
    title: 'Mais clareza para sua marca e seus processos.',
    description: 'Combine um site institucional com ferramentas digitais sob medida para as necessidades da sua equipe.',
    features: ['Site institucional', 'Formulários e captação', 'Processos personalizados'],
    preview: 'SOLUÇÃO CORPORATIVA', previewTitle: 'Uma presença digital\n à altura da sua empresa', previewDetail: 'Marca • Soluções • Atendimento',
    accent: '#1687B8',
  },
];

export function NextLevelSection({ onRequestProject }: { onRequestProject: (name: string, goal: string) => void }) {
  const [activeId, setActiveId] = useState('comercio');
  const active = segments.find((item) => item.id === activeId) ?? segments[0];

  return (
    <section id="proximo-nivel" className="relative overflow-hidden border-y border-[#dce4ec] bg-white py-20 md:py-28">
      <div className="pointer-events-none absolute -right-32 top-10 h-96 w-96 rounded-full bg-[#1687B8]/[0.06] blur-[100px]" />
      <div className="pointer-events-none absolute -left-32 bottom-0 h-80 w-80 rounded-full bg-[#28734c]/[0.05] blur-[100px]" />
      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto mb-12 max-w-3xl text-center">
          <span className="inline-flex items-center gap-2 rounded-full border border-[#1687B8]/15 bg-[#1687B8]/[0.07] px-4 py-2 text-[10px] font-extrabold uppercase tracking-[0.18em] text-[#126b91] sm:text-xs">
            <Sparkles size={14} /> Inspire-se no que é possível
          </span>
          <h2 className="mt-5 text-3xl font-extrabold leading-tight tracking-tight text-[#15263B] sm:text-4xl md:text-5xl">
            Imagine o próximo nível da <span className="text-[#1687B8]">sua empresa.</span>
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-[#536579] sm:text-lg">
            Selecione o tipo de negócio e descubra como um site, uma loja online ou um sistema personalizado pode fazer parte da sua rotina.
          </p>
        </div>

        <div className="grid gap-6 lg:grid-cols-[.85fr_1.15fr] lg:gap-8">
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-1">
            {segments.map((segment) => {
              const Icon = segment.icon;
              const selected = activeId === segment.id;
              return (
                <button key={segment.id} type="button" onClick={() => setActiveId(segment.id)} aria-pressed={selected}
                  className={"group flex items-center gap-4 rounded-2xl border p-4 text-left transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1687B8] " + (selected ? "border-[#1687B8]/45 bg-[#f3f9fc] shadow-[0_10px_28px_rgba(21,38,59,.07)]" : "border-[#dce4ec] bg-white hover:border-[#1687B8]/25 hover:bg-[#f9fbfd]")}>
                  <span className={"flex h-12 w-12 shrink-0 items-center justify-center rounded-xl transition-colors " + (selected ? "bg-[#15263B] text-white" : "bg-[#eef2f6] text-[#536579] group-hover:bg-[#e4edf4]")}><Icon size={21}/></span>
                  <span className="min-w-0 flex-1"><span className="block text-sm font-extrabold text-[#15263B]">{segment.label}</span><span className="mt-1 block text-xs text-[#68798b]">{segment.eyebrow}</span></span>
                  <ArrowRight size={17} className={selected ? "text-[#1687B8]" : "text-[#9aa8b6]"} />
                </button>
              );
            })}
          </div>

          <div className="overflow-hidden rounded-[1.75rem] border border-[#dce4ec] bg-[#f5f7fa] shadow-[0_24px_65px_rgba(21,38,59,.12)]">
            <AnimatePresence mode="wait">
              <motion.div key={active.id} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} transition={{ duration: .22 }}>
                <div className="relative overflow-hidden bg-[#15263B] text-white"><div className="relative h-56 overflow-hidden sm:h-72"><img src={active.image} alt={`Exemplo visual de ${active.label}`} className="h-full w-full object-cover transition-transform duration-700 hover:scale-[1.03]" loading="lazy"/><div className="absolute inset-0 bg-gradient-to-r from-[#101b2b]/95 via-[#101b2b]/55 to-transparent"/><div className="absolute inset-0 flex flex-col justify-center px-6 py-7 sm:px-8 sm:py-9">
                  <div className="absolute -right-16 -top-16 h-56 w-56 rounded-full blur-3xl" style={{ background: active.accent + '40' }} />
                  <div className="relative">
                    <span className="text-[10px] font-extrabold uppercase tracking-[.2em]" style={{ color: active.accent === '#28734c' ? '#9de0b6' : '#9bd9f4' }}>{active.preview}</span>
                    <h3 className="mt-3 whitespace-pre-line text-2xl font-extrabold leading-tight sm:text-3xl">{active.previewTitle}</h3>
                    <p className="mt-3 text-xs text-[#c5d4e2]">{active.previewDetail}</p>
                    <div className="mt-7 grid grid-cols-3 gap-2">
                      {[0,1,2].map((n) => <div key={n} className="rounded-lg border border-white/10 bg-white/[0.08] p-2 sm:p-3"><div className="h-1.5 rounded-full bg-white/25" /><div className="mt-2 h-8 rounded-md sm:h-12" style={{ background: active.accent + (n === 1 ? '50' : '30') }} /><div className="mt-2 h-1.5 w-2/3 rounded-full bg-white/20" /></div>)}
                    </div>
                    <p className="mt-4 text-[9px] text-[#aebfd0]">Visual ilustrativo • Projeto demonstrativo, não é um cliente real</p>
                  </div></div>
                </div>
                <div className="p-6 sm:p-8">
                  <span className="text-[10px] font-extrabold uppercase tracking-[.18em] text-[#1687B8]">Uma possibilidade para o seu negócio</span>
                  <h3 className="mt-3 text-xl font-extrabold leading-snug text-[#15263B] sm:text-2xl">{active.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-[#536579]">{active.description}</p>
                  <div className="mt-5 flex flex-wrap gap-2">{active.features.map((feature) => <span key={feature} className="inline-flex items-center gap-1.5 rounded-full border border-[#dce4ec] bg-white px-3 py-2 text-[11px] font-semibold text-[#34495e]"><Check size={12} className="text-[#28734c]"/>{feature}</span>)}</div>
                  <button type="button" onClick={() => onRequestProject(active.label, active.description)} className="mt-7 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#15263B] px-6 py-4 text-sm font-extrabold text-white transition hover:-translate-y-0.5 hover:bg-[#203a55] sm:w-auto">
                    Quero algo assim para minha empresa <ArrowRight size={16}/>
                  </button>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
        <p className="mt-7 text-center text-xs text-[#8290a0]">Cada solução é adaptada ao objetivo, à rotina e ao orçamento de cada negócio.</p>
      </div>
    </section>
  );
}
