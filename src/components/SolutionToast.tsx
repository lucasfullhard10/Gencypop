import { useEffect, useState } from 'react';
import { ArrowUpRight, CheckCircle2, X } from 'lucide-react';

const solutions = [
  { title: 'Site institucional profissional', detail: 'Uma presença digital clara para sua empresa.' },
  { title: 'Loja virtual sob medida', detail: 'Apresente produtos e facilite suas vendas online.' },
  { title: 'Sistema comercial personalizado', detail: 'Organize rotinas, dados e processos do negócio.' },
  { title: 'Landing page estratégica', detail: 'Uma página focada em apresentar sua oferta.' },
  { title: 'Automação de processos', detail: 'Reduza tarefas repetitivas e ganhe organização.' },
];

type Props = { suppressed?: boolean; onExplore: () => void };

export function SolutionToast({ suppressed = false, onExplore }: Props) {
  const [index, setIndex] = useState(0);
  const [visible, setVisible] = useState(false);
  const [dismissed, setDismissed] = useState(false);

  useEffect(() => {
    if (suppressed || dismissed) {
      setVisible(false);
      return;
    }
    const first = window.setTimeout(() => setVisible(true), 8500);
    const cycle = window.setInterval(() => {
      setIndex((current) => (current + 1) % solutions.length);
      setVisible(true);
    }, 15000);
    const hide = window.setInterval(() => setVisible(false), 6500);
    return () => {
      window.clearTimeout(first);
      window.clearInterval(cycle);
      window.clearInterval(hide);
    };
  }, [suppressed, dismissed]);

  if (!visible || suppressed || dismissed) return null;
  const item = solutions[index];

  return (
    <aside className="fixed bottom-20 left-3 z-40 w-[calc(100%-1.5rem)] max-w-sm sm:bottom-6 sm:left-6" aria-live="polite">
      <div className="relative overflow-hidden rounded-2xl border border-[#dce4ec] bg-white/95 p-4 pr-10 shadow-[0_18px_55px_rgba(21,38,59,.18)] backdrop-blur-xl">
        <button type="button" onClick={() => setDismissed(true)} aria-label="Fechar aviso de soluções" className="absolute right-3 top-3 rounded-full p-1.5 text-[#68798b] transition hover:bg-[#eef2f6] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1687B8]"><X size={15}/></button>
        <div className="flex items-start gap-3">
          <div className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#1687B8]/10 text-[#1687B8]"><CheckCircle2 size={19}/></div>
          <div className="min-w-0">
            <p className="text-[10px] font-extrabold uppercase tracking-wider text-[#1687B8]">Soluções que a Gencypop desenvolve</p>
            <p className="mt-1 text-sm font-extrabold leading-snug text-[#15263B]">{item.title}</p>
            <p className="mt-1 text-xs leading-relaxed text-[#536579]">{item.detail}</p>
            <button type="button" onClick={onExplore} className="mt-2 inline-flex items-center gap-1 text-xs font-bold text-[#126b91] hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1687B8]">
              Explorar soluções <ArrowUpRight size={13}/>
            </button>
          </div>
        </div>
        <p className="mt-3 border-t border-[#eef2f6] pt-2 text-[9px] text-[#8290a0]">Exemplos de serviços • Não são notificações de entregas recentes</p>
      </div>
    </aside>
  );
}
