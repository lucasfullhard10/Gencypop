import React from 'react';

const services = [
  { title: 'Criação de sites profissionais', text: 'Sites institucionais e comerciais responsivos para apresentar sua empresa, seus serviços e seus diferenciais com clareza, facilitar o contato e fortalecer sua presença online.' },
  { title: 'Web design para empresas e profissionais', text: 'Planejamento de páginas, organização de conteúdo e identidade visual digital com foco em navegação simples, leitura confortável e uma experiência consistente no celular e computador.' },
  { title: 'Lojas virtuais e e-commerce', text: 'Estruturas para catálogo de produtos, páginas de produto, carrinho de compras, pedidos e integrações definidas conforme a operação e o escopo do negócio.' },
  { title: 'Sistemas web personalizados', text: 'Painéis e ferramentas para organizar estoque, vendas, cadastros, relatórios e processos empresariais, com recursos planejados a partir da rotina de cada empresa.' },
  { title: 'Landing pages e presença digital', text: 'Páginas focadas em apresentar uma oferta, divulgar um serviço e facilitar pedidos de orçamento ou contato.' }
];

export const SEOServiceSection: React.FC = () => (
  <section id="agencia-web-design" className="border-y border-white/10 bg-[#080b10] py-16 md:py-20">
    <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
      <div className="max-w-3xl">
        <span className="text-xs font-extrabold uppercase tracking-[.18em] text-sky-300">Agência digital • Web design • Desenvolvimento</span>
        <h2 className="mt-4 text-3xl font-extrabold leading-tight tracking-tight text-white sm:text-4xl">Agência de web design e criação de sites para empresas</h2>
        <p className="mt-5 text-base leading-relaxed text-[#c2ceda]">A Gencypop cria sites profissionais, lojas virtuais, landing pages e sistemas web personalizados. Se você procura uma agência que cria sites para apresentar sua empresa, atrair oportunidades e facilitar o contato com clientes, conversamos sobre seus objetivos e planejamos uma solução de acordo com a necessidade do projeto.</p>
        <p className="mt-4 text-sm leading-relaxed text-[#9eafc2]">Atendimento a empresas e profissionais de Goiânia, Goiás e outras regiões do Brasil, com projetos remotos conforme o escopo.</p>
      </div>
      <div className="mt-9 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {services.map((service) => <article key={service.title} className="rounded-2xl border border-white/10 bg-[#101722] p-5 transition hover:border-sky-400/30"><h3 className="text-base font-bold text-white">{service.title}</h3><p className="mt-3 text-sm leading-relaxed text-[#b8c8d8]">{service.text}</p></article>)}
      </div>
      <div className="mt-8 flex flex-wrap items-center gap-4">
        <a href="/criacao-de-sites-goiania/" className="text-sm font-bold text-sky-300 hover:underline">Criação de sites em Goiânia →</a>
        <a href="/agencia-digital-goias/" className="text-sm font-bold text-sky-300 hover:underline">Agência digital em Goiás →</a>
        <a href="/sites-profissionais-para-empresas/" className="text-sm font-bold text-sky-300 hover:underline">Sites profissionais para empresas →</a>
      </div>
    </div>
  </section>
);
