import React from 'react';

const CasaServicos = () => {
  return (
    <section className="services-section">
      <div className="container">
        <h2 className="services-title">Nossos serviços</h2>
        <p className="services-subtitle">Criamos sites focados em resultados, com tecnologia de ponta e design que encanta.</p>

        <div className="services-grid">
          {/* Card de Serviço 1: Criação de Sites */}
          <div className="service-card">
            <svg xmlns="http://www.w3.org/2000/svg" width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="service-icon"><path d="M18 10h-1.26a2 2 0 0 0-1.74.9L14 14l-1.8-3.11a2 2 0 0 0-3.4 0L6.74 14.9A2 2 0 0 0 5 14L3.26 10H2a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h20a2 2 0 0 1 2 2v4a2 2 0 0 1-2 2z"></path><line x1="12" y1="20" x2="12" y2="22"></line><line x1="8" y1="20" x2="8" y2="22"></line><line x1="16" y1="20" x2="16" y2="22"></line><path d="M22 10a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h0a2 2 0 0 1 2 2v4a2 2 0 0 1-2 2z"></path></svg>
            <h3 className="card-title">Criação de Sites</h3>
            <p className="card-description">
              Desenvolvemos sites institucionais, blogs e portfólios profissionais. Nossas soluções são otimizadas para SEO e oferecem uma experiência de navegação impecável.
            </p>
          </div>

          {/* Card de Serviço 2: E-commerce */}
          <div className="service-card">
            <svg xmlns="http://www.w3.org/2000/svg" width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="service-icon"><path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"></path></svg>
            <h3 className="card-title">E-commerce</h3>
            <p className="card-description">
              Criamos lojas virtuais completas e seguras. Do catálogo de produtos à gestão de pagamentos, seu negócio online estará pronto para vender 24/7.
            </p>
          </div>

          {/* Card de Serviço 3: Manutenção e Suporte */}
          <div className="service-card">
            <svg xmlns="http://www.w3.org/2000/svg" width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="service-icon"><circle cx="12" cy="12" r="10"></circle><path d="M16 16s-1.5-3-4-3-4 3-4 3"></path><line x1="12" y1="8" x2="12" y2="12"></line><line x1="8" y1="12" x2="12" y2="12"></line><line x1="16" y1="12" x2="12" y2="12"></line></svg>
            <h3 className="card-title">Manutenção e Suporte</h3>
            <p className="card-description">
              Garantimos que seu site esteja sempre atualizado, seguro e funcionando perfeitamente. Oferecemos suporte técnico para que você não se preocupe com nada.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CasaServicos;