import { ArrowRight, ChevronDown, MessageCircle, ShieldCheck } from 'lucide-react';

const questions = [
  {
    question: 'Como sei qual solução é ideal para minha empresa?',
    answer: 'Você não precisa chegar com tudo definido. Primeiro entendemos sua rotina, seu objetivo e o problema que deseja resolver. Depois indicamos o caminho mais adequado — seja um site, uma loja virtual, um sistema ou uma combinação de soluções.',
  },
  {
    question: 'O valor é fechado ou depende do projeto?',
    answer: 'O investimento depende do escopo, das funcionalidades, integrações e do nível de personalização. Antes de começar, alinhamos o que será entregue e apresentamos uma proposta clara. Não tratamos valores de referência como preço fixo para qualquer projeto.',
  },
  {
    question: 'O que acontece depois que eu solicito um orçamento?',
    answer: 'Conversamos sobre sua necessidade, reunimos os requisitos principais e avaliamos o melhor formato. Com as informações alinhadas, você recebe uma proposta com escopo, etapas, prazo estimado e investimento para decidir com tranquilidade.',
  },
  {
    question: 'Posso pedir alterações durante o desenvolvimento?',
    answer: 'As validações são combinadas durante o projeto. Ajustes dentro do escopo são alinhados ao longo do processo; mudanças maiores ou novas funcionalidades podem exigir revisão de prazo e investimento. Isso fica transparente antes de avançar.',
  },
  {
    question: 'A Gencypop também ajuda com publicação e orientação?',
    answer: 'Sim. A entrega pode incluir preparação para publicação, configuração dos recursos previstos no escopo e orientação para você entender a solução. Hospedagem, domínio, serviços externos e suporte contínuo são definidos na proposta conforme a necessidade.',
  },
  {
    question: 'Preciso ter conhecimento técnico para contratar?',
    answer: 'Não. Nosso papel é traduzir sua necessidade para uma solução digital. Explicamos as decisões em linguagem simples e orientamos você durante as etapas importantes.',
  },
];

export function DecisionFAQ({ onRequestProject }: { onRequestProject: () => void }) {
  return (
    <section id="duvidas" className="relative border-t border-[#dce4ec] bg-white py-20 md:py-24">
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
        <div className="lg:col-span-5">
          <span className="inline-flex items-center gap-2 rounded-full bg-[#1687B8]/10 px-4 py-1.5 text-xs font-extrabold uppercase tracking-widest text-[#126b91]">
            <ShieldCheck size={14} /> Contrate com clareza
          </span>
          <h2 className="mt-5 text-3xl font-extrabold leading-tight tracking-tight text-[#15263B] md:text-4xl">
            Dúvidas comuns antes de tirar uma ideia do papel
          </h2>
          <p className="mt-4 max-w-xl text-base leading-relaxed text-[#536579]">
            Um projeto digital começa com uma boa conversa. Aqui explicamos como funciona para você decidir com mais segurança, sem compromisso e sem precisar dominar a parte técnica.
          </p>
          <button onClick={onRequestProject} className="mt-7 inline-flex items-center gap-2 rounded-xl bg-[#15263B] px-6 py-3.5 text-sm font-extrabold text-white transition hover:-translate-y-0.5 hover:bg-[#203a55]">
            Conversar sobre meu projeto <ArrowRight size={16} />
          </button>
          <p className="mt-3 text-xs text-[#68798b]">Escopo e investimento são alinhados antes do desenvolvimento.</p>
        </div>
        <div className="lg:col-span-7">
          <div className="divide-y divide-[#e4eaf0] rounded-2xl border border-[#dce4ec] bg-[#f8fafc] px-5 sm:px-7">
            {questions.map((item, index) => (
              <details key={item.question} className="group py-5" open={index === 0}>
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-left text-sm font-extrabold text-[#15263B] marker:hidden sm:text-base">
                  {item.question}
                  <ChevronDown size={18} className="shrink-0 text-[#1687B8] transition-transform group-open:rotate-180" />
                </summary>
                <p className="mt-3 pr-8 text-sm leading-relaxed text-[#536579]">{item.answer}</p>
              </details>
            ))}
          </div>
          <div className="mt-5 flex items-start gap-3 rounded-xl border border-[#dce4ec] bg-white p-4">
            <MessageCircle size={18} className="mt-0.5 shrink-0 text-[#28734c]" />
            <p className="text-xs leading-relaxed text-[#536579]">Sua necessidade é diferente dessas perguntas? <a href="https://api.whatsapp.com/send?phone=5562999977530&text=Ol%C3%A1!%20Tenho%20uma%20d%C3%BAvida%20sobre%20um%20projeto%20digital." target="_blank" rel="noopener noreferrer" className="font-bold text-[#126b91] underline underline-offset-2">Fale diretamente com a Gencypop.</a></p>
          </div>
        </div>
      </div>
    </section>
  );
}
