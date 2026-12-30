import { useEffect, useMemo, useState } from 'react';
import { ArrowLeft, ArrowRight, CheckCircle2, Gauge, Lightbulb, MessageCircle, Sparkles } from 'lucide-react';

type Answer = { label: string; value: string };
type Question = { title: string; help: string; options: Answer[] };

const questions: Question[] = [
  {
    title: 'Qual é o segmento do seu negócio?',
    help: 'Vamos adaptar as recomendações ao seu tipo de empresa.',
    options: [
      { label: 'Loja ou comércio', value: 'comercio' },
      { label: 'Alimentação (restaurante, café, lanchonete)', value: 'alimentacao' },
      { label: 'Serviços ou profissional autônomo', value: 'servicos' },
      { label: 'Empresa, indústria ou distribuidora', value: 'empresa' },
      { label: 'Estou começando ou tenho uma ideia', value: 'ideia' },
      { label: 'Outro segmento', value: 'outro' },
    ],
  },
  {
    title: 'Como seus clientes encontram e compram de você?',
    help: 'Escolha a opção que mais representa sua realidade hoje.',
    options: [
      { label: 'Principalmente pelo Instagram ou WhatsApp', value: 'social' },
      { label: 'Na loja física ou por atendimento presencial', value: 'fisico' },
      { label: 'Já vendo pelo meu site ou loja virtual', value: 'online' },
      { label: 'Uso vários canais de venda', value: 'multicanal' },
      { label: 'Ainda estou estruturando o negócio', value: 'inicio' },
    ],
  },
  {
    title: 'Sua empresa já tem um site profissional?',
    help: 'Uma presença digital própria pode ajudar sua marca a ser encontrada e apresentar seus serviços.',
    options: [
      { label: 'Não tenho site', value: 'nao' },
      { label: 'Tenho, mas está desatualizado ou não funciona bem', value: 'desatualizado' },
      { label: 'Tenho um site e quero melhorar', value: 'melhorar' },
      { label: 'Sim, meu site atende bem', value: 'sim' },
    ],
  },
  {
    title: 'Como você controla estoque, pedidos ou tarefas?',
    help: 'Queremos entender o quanto sua rotina pode ser simplificada.',
    options: [
      { label: 'Planilhas, caderno ou controles manuais', value: 'manual' },
      { label: 'Aplicativos separados ou ferramentas simples', value: 'separado' },
      { label: 'Já uso um sistema, mas sinto falta de recursos', value: 'limitado' },
      { label: 'Tenho um sistema integrado que funciona bem', value: 'integrado' },
      { label: 'Ainda não preciso controlar isso', value: 'nao_aplica' },
    ],
  },
  {
    title: 'Qual é o maior desafio do seu negócio hoje?',
    help: 'Escolha o problema que mais gostaria de resolver.',
    options: [
      { label: 'Atrair mais clientes e vender mais', value: 'vendas' },
      { label: 'Ter uma presença digital mais profissional', value: 'presenca' },
      { label: 'Organizar estoque, pedidos e operação', value: 'organizacao' },
      { label: 'Reduzir tarefas manuais e ganhar tempo', value: 'automacao' },
      { label: 'Criar uma solução digital ou ideia nova', value: 'projeto' },
    ],
  },
  {
    title: 'O que você gostaria de construir ou melhorar?',
    help: 'Pode marcar a opção mais próxima do que imagina.',
    options: [
      { label: 'Um site institucional ou profissional', value: 'site' },
      { label: 'Uma loja virtual para vender online', value: 'loja' },
      { label: 'Um sistema personalizado para minha empresa', value: 'sistema' },
      { label: 'Um aplicativo ou plataforma digital', value: 'app' },\n      { label: 'Automatizar processos', value: 'automacao' },
      { label: 'Ainda não sei — quero receber uma orientação', value: 'orientacao' },
    ],
  },
  {
    title: 'Em que momento você pretende investir nessa melhoria?',
    help: 'Isso ajuda a entender o melhor próximo passo.',
    options: [
      { label: 'Quero conversar e começar em breve', value: 'agora' },
      { label: 'Estou pesquisando opções e orçamento', value: 'pesquisa' },
      { label: 'Quero planejar para os próximos meses', value: 'futuro' },
      { label: 'Só quero conhecer as possibilidades', value: 'curioso' },
    ],
  },
];

const recommendationFor = (answers: string[]) => {
  const [segment, sales, website, operation, challenge, desired] = answers;
  const recommendations: string[] = [];
  if (desired === 'loja' || sales === 'social' || sales === 'inicio') recommendations.push('Loja virtual ou catálogo digital com pedidos online');
  if (desired === 'site' || website === 'nao' || website === 'desatualizado' || challenge === 'presenca') recommendations.push('Site profissional ou institucional moderno');
  if (desired === 'sistema' || operation === 'manual' || operation === 'separado' || operation === 'limitado' || challenge === 'organizacao') recommendations.push('Sistema personalizado para gestão, estoque, vendas ou processos');
  if (desired === 'app' || challenge === 'projeto' || segment === 'ideia') recommendations.push('Plataforma web ou aplicativo sob medida para sua ideia');
  if (challenge === 'automacao' || desired === 'automacao') recommendations.push('Automação de tarefas e integração de ferramentas');
  if (challenge === 'vendas') recommendations.push('Estratégia digital com site, landing page ou e-commerce');
  if (recommendations.length === 0 || desired === 'orientacao') recommendations.push('Consultoria inicial para definir a solução digital mais adequada');
  return [...new Set(recommendations)];
};

export function DiagnosticQuiz({ initialInterest = '' }: { initialInterest?: string }) {
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState<string[]>(Array(questions.length).fill(''));\n  useEffect(() => {\n    if (initialInterest) setAnswers((current) => current.map((answer, index) => index === 5 ? initialInterest : answer));\n  }, [initialInterest]);
  const [result, setResult] = useState(false);
  const progress = Math.round(((step + (result ? 1 : 0)) / questions.length) * 100);
  const recommendations = useMemo(() => recommendationFor(answers), [answers]);

  const selectAnswer = (value: string) => setAnswers((current) => current.map((answer, index) => index === step ? value : answer));
  const goNext = () => {
    if (!answers[step]) return;
    if (step === questions.length - 1) setResult(true);
    else setStep((current) => current + 1);
  };
  const whatsappMessage = [
    'Olá, Gencypop! Fiz o Diagnóstico Digital Gratuito no site e gostaria de conversar sobre uma solução para meu negócio.',
    '',
    'Segmento: ' + (questions[0].options.find((o) => o.value === answers[0])?.label || answers[0]),
    'Principal desafio: ' + (questions[4].options.find((o) => o.value === answers[4])?.label || answers[4]),
    'Interesse: ' + (questions[5].options.find((o) => o.value === answers[5])?.label || answers[5]),
    '',
    'Sugestões do diagnóstico:',
    ...recommendations.map((item) => '- ' + item),
    '',
    'Gostaria de entender as opções e solicitar um orçamento personalizado.',
  ].join('\n');

  return (
    <div className="mx-auto max-w-5xl overflow-hidden rounded-3xl border border-white/10 bg-[#0d121b] shadow-[0_25px_90px_rgba(0,0,0,0.4)]">
      <div className="flex flex-col gap-3 border-b border-white/10 px-5 py-4 sm:flex-row sm:items-center sm:justify-between sm:px-7">
        <div>
          <p className="text-sm font-bold text-white">Diagnóstico empresarial Gencypop</p>
          <p className="mt-1 text-xs text-gray-400">7 perguntas rápidas • Gratuito • Sem compromisso</p>
        </div>
        <span className="w-fit rounded-full border border-[#59d533]/20 bg-[#59d533]/10 px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-[#78e957]">Personalizado para seu negócio</span>
      </div>
      <div className="p-5 sm:p-8 md:p-10">
        {!result ? (
          <>
            <div className="mb-8">
              <div className="mb-2 flex items-center justify-between text-xs text-gray-400">
                <span>Etapa {step + 1} de {questions.length}</span>
                <span>{Math.round(((step + 1) / questions.length) * 100)}% concluído</span>
              </div>
              <div className="h-1.5 overflow-hidden rounded-full bg-white/10">
                <div className="h-full rounded-full bg-gradient-to-r from-[#00befc] to-[#59d533] transition-all duration-300" style={{ width: ((step + 1) / questions.length) * 100 + '%' }} />
              </div>
            </div>
            <div className="mx-auto max-w-3xl">
              <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-[#00befc]"><Sparkles size={14} /> Diagnóstico gratuito</span>
              <h3 className="mt-3 text-2xl font-extrabold leading-tight text-white sm:text-3xl">{questions[step].title}</h3>
              <p className="mt-2 text-sm text-gray-400">{questions[step].help}</p>
              <div className="mt-6 grid gap-3 sm:grid-cols-2">
                {questions[step].options.map((option) => {
                  const active = answers[step] === option.value;
                  return (
                    <button key={option.value} type="button" onClick={() => selectAnswer(option.value)} className={`group flex min-h-[60px] items-center justify-between gap-4 rounded-2xl border px-4 py-4 text-left text-sm font-semibold transition-all ${active ? 'border-[#00befc]/70 bg-[#00befc]/10 text-white shadow-[0_0_25px_rgba(0,190,252,.08)]' : 'border-white/10 bg-white/[0.025] text-gray-300 hover:border-white/25 hover:bg-white/[0.05]'}`}>
                      <span>{option.label}</span>
                      <span className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-full border ${active ? 'border-[#00befc] bg-[#00befc] text-[#07111a]' : 'border-white/20 text-transparent'}`}>{active && <CheckCircle2 size={14} />}</span>
                    </button>
                  );
                })}
              </div>
              <div className="mt-8 flex items-center justify-between gap-3">
                <button type="button" onClick={() => setStep((current) => Math.max(0, current - 1))} disabled={step === 0} className="inline-flex items-center gap-2 rounded-xl border border-white/10 px-4 py-3 text-sm font-semibold text-gray-300 transition hover:bg-white/5 disabled:cursor-not-allowed disabled:opacity-30"><ArrowLeft size={16} /> Voltar</button>
                <button type="button" onClick={goNext} disabled={!answers[step]} className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-[#00befc] to-[#0072b5] px-6 py-3 text-sm font-extrabold text-white shadow-[0_4px_20px_rgba(0,190,252,.2)] transition hover:-translate-y-0.5 hover:brightness-110 disabled:cursor-not-allowed disabled:opacity-40">{step === questions.length - 1 ? 'Ver meu diagnóstico' : 'Próxima pergunta'} <ArrowRight size={16} /></button>
              </div>
            </div>
          </>
        ) : (
          <div className="mx-auto max-w-3xl">
            <div className="inline-flex items-center gap-2 rounded-full border border-[#59d533]/20 bg-[#59d533]/10 px-4 py-2 text-xs font-bold uppercase tracking-widest text-[#78e957]"><Gauge size={15} /> Seu diagnóstico está pronto</div>
            <h3 className="mt-4 text-3xl font-extrabold text-white sm:text-4xl">Seu próximo passo digital começa aqui.</h3>
            <p className="mt-3 text-sm leading-relaxed text-gray-300">Com base nas suas respostas, estas são algumas soluções que podem ajudar sua empresa. A Gencypop pode desenvolver um projeto personalizado conforme sua necessidade, objetivos e orçamento.</p>
            <div className="mt-6 grid gap-3">
              {recommendations.map((recommendation) => <div key={recommendation} className="flex items-start gap-3 rounded-2xl border border-white/10 bg-white/[0.03] p-4"><span className="mt-0.5 rounded-lg bg-[#00befc]/10 p-2 text-[#00befc]"><Lightbulb size={18} /></span><div><p className="text-sm font-bold text-white">{recommendation}</p><p className="mt-1 text-xs leading-relaxed text-gray-400">Vamos entender seu cenário e planejar uma solução sob medida.</p></div></div>)}
            </div>
            <div className="mt-7 rounded-2xl border border-[#00befc]/20 bg-[#00befc]/[0.06] p-5">
              <p className="text-sm font-bold text-white">Quer transformar essas sugestões em realidade?</p>
              <p className="mt-1 text-xs leading-relaxed text-gray-300">Converse com a equipe da Gencypop. Vamos entender seu projeto e preparar um orçamento personalizado, sem compromisso.</p>
              <a href={`https://wa.me/5562999977530?text=${encodeURIComponent(whatsappMessage)}`} target="_blank" rel="noopener noreferrer" className="mt-4 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#59d533] px-5 py-3.5 text-sm font-extrabold text-[#07120a] transition hover:-translate-y-0.5 hover:bg-[#75e653] sm:w-auto"><MessageCircle size={17} /> Receber orientação pelo WhatsApp</a>
            </div>
            <button type="button" onClick={() => { setStep(0); setAnswers(Array(questions.length).fill('')); setResult(false); }} className="mt-5 text-xs font-semibold text-gray-400 underline underline-offset-4 hover:text-white">Refazer diagnóstico</button>
          </div>
        )}
      </div>
    </div>
  );
}
