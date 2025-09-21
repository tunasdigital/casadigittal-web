import React from 'react';

export default function CasaHero() {
  return (
    <section className="hero-cd bg-hero-gradient">
      <div className="hero-inner">
        <h1 className="hero-title">Seu negócio merece um site que vende.</h1>
        <p className="hero-subtitle">Deixamos a complexidade técnica com a gente para você focar no que realmente importa.</p>
        <div className="hero-buttons">
          <a href="#catalogo" className="hero-cta-main">Ver Catálogo de Estilos</a>
          <a href="https://wa.me/5548999999999" target="_blank" rel="noreferrer" className="hero-cta-secondary">Falar no WhatsApp</a>
        </div>
      </div>
    </section>
  );
}