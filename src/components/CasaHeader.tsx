'use client'
import Image from 'next/image'
import Link from 'next/link'
import { useEffect, useRef, useState } from 'react'

export default function CasaHeader(){
  const headerRef = useRef<HTMLDivElement>(null)
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(()=>{
    const onScroll = () => {
      const isScrolled = window.scrollY > 80;
      setScrolled(isScrolled);
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  },[])

  return (
    <header ref={headerRef} className={`header-cd ${scrolled ? 'is-scrolled' : 'at-top'}`}>
      <div className="header-inner">
        <Link href="#top" className="brand" aria-label="Casa Digittal">
          <Image 
            src="/assets/img/logo/casa-logo.png"
            alt="Casa Digit(t)al - Logotipo"
            width={150} 
            height={40} 
            priority
          />
        </Link>
        <nav className="nav-cd">
          <Link href="#" className="nav-link">Home</Link>
          <Link href="#servicos" className="nav-link">Serviços</Link>
          <Link href="#catalogo" className="nav-link">Catálogo</Link>
          <Link href="#sobre" className="nav-link">Sobre</Link>
        </nav>
        <div className="nav-cta-wrap">
          <a className="nav-cta" href="https://wa.me/5548999999999" target="_blank" rel="noreferrer">Falar no WhatsApp</a>
        </div>
      </div>
    </header>
  );
}