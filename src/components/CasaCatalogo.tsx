'use client'
import Image from 'next/image'
import { useMemo, useState } from 'react'

type Item = { id:number; img:string; titulo:string; categoria:string }

const DATA: Item[] = [
  { id:1, img:'/catalogo/demo-1.jpg', titulo:'Gastronomia elegante', categoria:'Gastronomia' },
  { id:2, img:'/catalogo/demo-2.jpg', titulo:'Clínica Essencial', categoria:'Saúde' },
  { id:3, img:'/catalogo/demo-3.jpg', titulo:'Imobiliária Vista', categoria:'Imobiliário' },
  { id:4, img:'/catalogo/demo-4.jpg', titulo:'Escola Prisma', categoria:'Educação' },
  { id:5, img:'/catalogo/demo-5.jpg', titulo:'Consultoria Pro', categoria:'Profissionais' },
  { id:6, img:'/catalogo/demo-6.jpg', titulo:'SaaS Flow', categoria:'SaaS/Apps' },
]

const CATS = ['Todos','Gastronomia','Saúde','Imobiliário','Educação','Profissionais','SaaS/Apps','Loja','Institucional','Landing']

export default function CasaCatalogo(){
  const [cat, setCat] = useState<string>('Todos')
  const items = useMemo(()=> cat==='Todos' ? DATA : DATA.filter(i=>i.categoria===cat), [cat])

  return (
    <section id="catalogo" className="section">
      <div className="container">
        <h2>Catálogo de Estilos</h2>
        <p className="muted">Templates licenciáveis como ponto de partida. Personalizamos para sua marca.</p>

        <div className="chips">
          {CATS.map(c => (
            <button key={c} className={`chip ${c===cat ? 'active' : ''}`} onClick={()=>setCat(c)}>{c}</button>
          ))}
        </div>

        <div className="catalogo-grid">
          {items.map(item => (
            <article key={item.id} className="card">
              <div className="card-media">
                <Image src={item.img} alt={item.titulo} width={1200} height={800} style={{width:'100%', height:'auto'}} />
                <span className="badge">Licenciável</span>
              </div>
              <div className="card-body">
                <div className="card-title">{item.titulo}</div>
                <div className="card-meta">{item.categoria}</div>
              </div>
              <div className="card-actions">
                <a className="btn btn-pill" href={`https://wa.me/5547999933554?text=Quero%20o%20estilo:%20${encodeURIComponent(item.titulo)}`} target="_blank" rel="noreferrer">Quero neste estilo</a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}