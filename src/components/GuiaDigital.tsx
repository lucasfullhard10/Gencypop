import React from 'react';
import { ArrowLeft, ArrowRight, BookOpen, Globe, ShoppingCart, Workflow, Wrench, Smartphone, MessageCircle, CheckCircle2 } from 'lucide-react';
import { Logo } from './Logo';

const whatsapp = (topic: string) => `https://api.whatsapp.com/send?phone=5562999977530&text=${encodeURIComponent(`Olá! Li o Guia Digital da Gencypop e gostaria de conversar sobre ${topic}.`)}`;

const concepts = [
  { id: 'site', icon: Globe, title: 'O que é um site?', summary: 'Um site é um conjunto de páginas e conteúdos acessados pela internet por meio de um endereço, como suaempresa.com.br.', details: 'Ele pode apresentar informações, imagens, serviços, produtos, formulários e formas de contato. É como um espaço digital que fica disponível para as pessoas conhecerem seu negócio, mesmo fora do horário comercial.', examples: ['Apresentar sua empresa e seus serviços', 'Mostrar portfólio, endereço e contatos', 'Publicar conteúdos e responder dúvidas', 'Receber pedidos de orçamento'] },
  { id: 'institucional', icon: BookOpen, title: 'O que é um site institucional?', summary: 'É um site criado principalmente para apresentar uma empresa, marca, profissional ou organização e transmitir confiança.', details: 'Normalmente reúne páginas como Início, Sobre, Serviços, Diferenciais, Portfólio e Contato. Não precisa vender diretamente pela internet: seu papel é explicar quem você é, o que faz e como o cliente pode falar com você.', examples: ['Empresas e prestadores de serviços', 'Clínicas, escritórios e profissionais', 'Indústrias e negócios locais', 'Marcas que querem fortalecer sua presença digital'] },
  { id: 'loja', icon: ShoppingCart, title: 'O que é uma loja virtual?', summary: 'É um comércio pela internet em que o cliente pode conhecer produtos, escolher itens e realizar uma compra online.', details: 'Uma loja virtual pode incluir catálogo, fotos, categorias, carrinho, checkout, meios de pagamento, cálculo de entrega e gestão de pedidos. A estrutura ideal depende dos produtos e da operação de cada negócio.', examples: ['Vender produtos sem depender apenas de uma loja física', 'Receber pedidos a qualquer hora', 'Organizar catálogo e informações dos produtos', 'Ampliar o alcance da marca para outras regiões'] },
  { id: 'sistema', icon: Workflow, title: 'O que é um sistema?', summary: 'Um sistema é uma ferramenta digital que reúne funções e informações para executar ou organizar atividades de uma empresa.', details: 'Em vez de controlar tudo em papéis ou várias planilhas, a empresa pode registrar dados em um só lugar, acompanhar resultados e automatizar etapas. Sistemas podem funcionar no navegador, no computador ou no celular.', examples: ['Controle de estoque e movimentações', 'Cadastro de clientes e fornecedores', 'Vendas, pedidos e relatórios', 'Agenda, atendimento e gestão de tarefas'] },
  { id: 'personalizado', icon: Wrench, title: 'O que é um sistema personalizado?', summary: 'É um sistema desenvolvido ou adaptado para atender aos processos, regras e necessidades específicas de uma empresa.', details: 'Em vez de obrigar o negócio a se adaptar a um software genérico, o projeto começa entendendo como a empresa trabalha. As funções são planejadas conforme prioridades, orçamento e possibilidade de evolução. Um sistema personalizado precisa de escopo, testes, segurança e manutenção bem definidos.', examples: ['Fluxos exclusivos de aprovação ou atendimento', 'Painéis com indicadores relevantes para a operação', 'Integração entre áreas ou ferramentas', 'Recursos que softwares prontos não oferecem'] },
  { id: 'landing', icon: ArrowRight, title: 'O que é uma landing page?', summary: 'É uma página criada para conduzir o visitante a uma ação específica, como pedir orçamento, se cadastrar ou comprar.', details: 'Ela costuma ter uma mensagem clara, benefícios, informações essenciais e um botão de ação. É muito usada em campanhas de anúncios e divulgação de serviços ou produtos.', examples: ['Captar contatos interessados', 'Divulgar um serviço ou lançamento', 'Receber inscrições para um evento', 'Apresentar uma oferta com foco em conversão'] },
  { id: 'webapp', icon: Smartphone, title: 'O que é uma aplicação web?', summary: 'É uma ferramenta que funciona pelo navegador e permite que a pessoa interaja com recursos, dados e tarefas, não apenas leia informações.', details: 'Pode ter login, painel, cadastros, relatórios e diferentes níveis de acesso. Muitos sistemas empresariais modernos são aplicações web, acessíveis em computadores, tablets e celulares com conexão à internet.', examples: ['Painel de gestão empresarial', 'Sistema de estoque e vendas', 'Portal de clientes ou funcionários', 'Ferramentas de acompanhamento de processos'] },
];

export const GuiaDigital: React.FC = () => (
  <main className="min-h-screen bg-[#080b10] text-white">
    <header className="sticky top-0 z-20 border-b border-white/10 bg-[#080b10]/90 backdrop-blur-xl">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-4">
        <a href="/" aria-label="Voltar para o início da Gencypop"><Logo iconSize={30} /></a>
        <a href="/" className="inline-flex items-center gap-2 text-sm font-semibold text-gray-300 transition hover:text-white"><ArrowLeft size={16}/> Início</a>
      </div>
    </header>

    <section className="border-b border-white/10 bg-gradient-to-br from-[#101a27] via-[#080b10] to-[#0d1712] px-5 py-16 md:py-24">
      <div className="mx-auto max-w-4xl">
        <span className="inline-flex items-center gap-2 rounded-full border border-sky-400/20 bg-sky-400/10 px-3 py-1.5 text-xs font-bold uppercase tracking-wider text-sky-300"><BookOpen size={14}/> Guia de tecnologia para iniciantes</span>
        <h1 className="mt-6 text-4xl font-extrabold leading-tight tracking-tight sm:text-5xl md:text-6xl">Entenda o mundo digital <span className="text-sky-300">sem complicação</span></h1>
        <p className="mt-6 max-w-3xl text-lg leading-relaxed text-gray-300">O que é um site? Qual a diferença entre loja virtual e sistema? E o que significa desenvolver uma solução personalizada? Explicamos os conceitos de forma simples, com exemplos do dia a dia.</p>
        <p className="mt-5 text-sm text-gray-400">Conteúdo educativo da Gencypop • Para empreendedores, profissionais e curiosos</p>
        <div className="mt-8 flex flex-wrap gap-3">
          <a href="#conceitos" className="rounded-xl bg-sky-400 px-5 py-3 text-sm font-extrabold text-[#06111a] transition hover:bg-sky-300">Explorar os conceitos <ArrowRight className="ml-2 inline" size={16}/></a>
          <a href={whatsapp('uma solução digital para minha empresa')} target="_blank" rel="noopener noreferrer" className="rounded-xl border border-white/15 px-5 py-3 text-sm font-bold text-white transition hover:bg-white/5">Tirar uma dúvida com a Gencypop</a>
        </div>
      </div>
    </section>

    <section id="conceitos" className="mx-auto max-w-6xl px-5 py-16 md:py-20">
      <div className="mb-10 max-w-3xl"><p className="text-xs font-extrabold uppercase tracking-[.18em] text-sky-300">Conceitos essenciais</p><h2 className="mt-3 text-3xl font-extrabold sm:text-4xl">O que cada solução faz?</h2><p className="mt-4 leading-relaxed text-gray-400">Conheça as principais opções e descubra qual delas pode fazer sentido para seu objetivo.</p></div>
      <div className="grid gap-6 md:grid-cols-2">
        {concepts.map(({id, icon: Icon, title, summary, details, examples}) => (
          <article key={id} id={id} className="scroll-mt-24 rounded-2xl border border-white/10 bg-white/[.03] p-6 transition hover:border-sky-400/25 hover:bg-white/[.045] md:p-8">
            <div className="flex items-start gap-4"><span className="rounded-xl border border-sky-400/15 bg-sky-400/10 p-3 text-sky-300"><Icon size={22}/></span><div><h2 className="text-xl font-bold sm:text-2xl">{title}</h2><p className="mt-3 leading-relaxed text-gray-300">{summary}</p></div></div>
            <p className="mt-5 text-sm leading-relaxed text-gray-400">{details}</p>
            <h3 className="mt-5 text-sm font-bold text-white">Para que pode servir:</h3>
            <ul className="mt-3 space-y-2">{examples.map((item) => <li key={item} className="flex gap-2 text-sm text-gray-400"><CheckCircle2 size={16} className="mt-0.5 shrink-0 text-emerald-400"/>{item}</li>)}</ul>
          </article>
        ))}
      </div>
    </section>

    <section className="border-y border-white/10 bg-[#0d131c] px-5 py-16">
      <div className="mx-auto max-w-4xl">
        <h2 className="text-3xl font-extrabold sm:text-4xl">Site, loja virtual ou sistema: qual escolher?</h2>
        <p className="mt-4 leading-relaxed text-gray-300">Depende do que você quer alcançar. Um site institucional ajuda a apresentar e fortalecer sua empresa. Uma loja virtual é voltada para vender produtos online. Um sistema organiza atividades, dados e processos internos. E uma landing page concentra a atenção em uma ação específica.</p>
        <div className="mt-7 overflow-x-auto rounded-xl border border-white/10">
          <table className="w-full min-w-[540px] text-left text-sm">
            <thead className="bg-white/[.05] text-gray-200"><tr><th className="p-4">Solução</th><th className="p-4">Principal objetivo</th><th className="p-4">Exemplo</th></tr></thead>
            <tbody className="divide-y divide-white/10 text-gray-400">
              <tr><td className="p-4 font-semibold text-white">Site institucional</td><td className="p-4">Apresentar e gerar confiança</td><td className="p-4">Site de uma empresa de serviços</td></tr>
              <tr><td className="p-4 font-semibold text-white">Loja virtual</td><td className="p-4">Vender pela internet</td><td className="p-4">Catálogo, carrinho e pedidos</td></tr>
              <tr><td className="p-4 font-semibold text-white">Sistema</td><td className="p-4">Organizar processos e dados</td><td className="p-4">Controle de estoque e vendas</td></tr>
              <tr><td className="p-4 font-semibold text-white">Landing page</td><td className="p-4">Levar a uma ação</td><td className="p-4">Página de campanha e orçamento</td></tr>
            </tbody>
          </table>
        </div>
      </div>
    </section>

    <section className="mx-auto max-w-4xl px-5 py-16">
      <h2 className="text-3xl font-extrabold sm:text-4xl">Perguntas frequentes</h2>
      <div className="mt-8 space-y-6">
        <div><h3 className="font-bold text-white">Preciso de um site mesmo se minha empresa já usa redes sociais?</h3><p className="mt-2 text-sm leading-relaxed text-gray-400">As redes sociais ajudam na divulgação, mas um site oferece um espaço próprio para organizar informações, apresentar serviços, aparecer em pesquisas e criar caminhos de contato ou venda. Os dois podem trabalhar juntos.</p></div>
        <div><h3 className="font-bold text-white">Um sistema personalizado funciona no celular?</h3><p className="mt-2 text-sm leading-relaxed text-gray-400">Pode funcionar. Isso deve ser previsto no planejamento do projeto, junto com as telas, recursos e dispositivos que precisam ser atendidos.</p></div>
        <div><h3 className="font-bold text-white">É possível começar simples e adicionar recursos depois?</h3><p className="mt-2 text-sm leading-relaxed text-gray-400">Em muitos projetos, sim. O ideal é planejar uma primeira versão com as funções prioritárias e deixar a evolução organizada, considerando arquitetura, custos e necessidades futuras.</p></div>
        <div><h3 className="font-bold text-white">Quanto custa criar um site ou sistema?</h3><p className="mt-2 text-sm leading-relaxed text-gray-400">O valor varia conforme funcionalidades, design, integrações, conteúdo, segurança e complexidade. Uma conversa inicial ajuda a definir o escopo e preparar uma proposta adequada.</p></div>
      </div>
    </section>

    <section className="px-5 pb-20">
      <div className="mx-auto max-w-5xl rounded-3xl border border-sky-400/20 bg-gradient-to-br from-[#132333] to-[#101711] p-8 text-center md:p-12">
        <span className="inline-flex items-center gap-2 text-sm font-bold text-sky-300"><MessageCircle size={17}/> Quer transformar uma ideia em projeto?</span>
        <h2 className="mx-auto mt-4 max-w-3xl text-3xl font-extrabold sm:text-4xl">Agora que você conhece as opções, vamos encontrar a solução certa para seu negócio.</h2>
        <p className="mx-auto mt-4 max-w-2xl text-gray-300">A Gencypop desenvolve sites, lojas virtuais, sistemas personalizados e soluções digitais conforme a necessidade de cada projeto.</p>
        <a href={whatsapp('um projeto digital')} target="_blank" rel="noopener noreferrer" className="mt-7 inline-flex items-center justify-center gap-2 rounded-xl bg-sky-400 px-6 py-4 text-sm font-extrabold text-[#06111a] transition hover:bg-sky-300">Conversar sobre meu projeto <ArrowRight size={17}/></a>
      </div>
    </section>
    <footer className="border-t border-white/10 px-5 py-8 text-center text-xs text-gray-500"><a href="/" className="text-gray-300 hover:text-white">Gencypop</a> • Guia Digital para aprender sobre sites, lojas e sistemas • <a href="/" className="text-sky-300 hover:underline">Voltar ao site principal</a></footer>
  </main>
);
