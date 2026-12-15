import React, { useState, useMemo } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { PRODUCTS, SERIES_CATEGORIES, STORE_CONFIG } from '../data/products';
import { useInstagramFeed } from '../hooks/useInstagramFeed';
import ProductCard from '../components/ProductCard';
import { ArrowRight, ArrowUpRight } from 'lucide-react';

export default function Home({ onOpenZoom }) {
  const navigate = useNavigate();
  const { photos: feedPhotos } = useInstagramFeed();
  const [activeSeries, setActiveSeries] = useState('all');

  const filteredProducts = useMemo(() => {
    return PRODUCTS.filter((p) => activeSeries === 'all' || p.series === activeSeries);
  }, [activeSeries]);

  return (
    <div className="space-y-16 sm:space-y-24 pb-20 sm:pb-28">

      {/* HERO SECTION — PORTFOLIO + CUADROS */}
      <section className="pt-6 pb-12 sm:pt-12 sm:pb-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            
            {/* Left: Intro & Actions */}
            <div className="lg:col-span-6 space-y-6 animate-fade-up">
              <div className="space-y-3">
                <span className="text-[10px] font-mono uppercase tracking-[0.22em] text-[#8C4A32] block">
                  @javaonfilm · 35mm
                </span>
                <h1 className="text-4xl sm:text-5xl lg:text-[58px] font-serif font-normal tracking-tight text-[#141413] leading-[1.06]">
                  Rollos de 35mm, viajes y caballos.
                </h1>
              </div>

              <p className="text-sm sm:text-base text-[#6E6A63] leading-relaxed max-w-md font-light">
                Mi archivo visual en película analógica. Recorre todas las fotografías del portafolio o elige tus favoritas de viajes y caballos para llevarlas en cuadro.
              </p>

              <div className="pt-1 flex flex-wrap items-center gap-3.5">
                <Link
                  to="/portafolio"
                  className="px-7 py-3.5 bg-[#141413] hover:bg-[#2A2A28] text-[#FAF8F5] text-xs font-mono uppercase tracking-[0.2em] transition-colors inline-flex items-center gap-3 group"
                >
                  <span>Ver Portafolio</span>
                  <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform stroke-[1.5]" />
                </Link>
                <a
                  href="#cuadros"
                  className="px-6 py-3.5 border border-[#E6E1DA] hover:border-[#141413] text-[#141413] text-xs font-mono uppercase tracking-[0.18em] transition-colors"
                >
                  Comprar Cuadros
                </a>
              </div>

              <div className="pt-6 flex items-center gap-6 border-t border-[#E6E1DA] text-[11px] font-mono text-[#6E6A63]">
                <span>Olympus mju I</span>
                <span>·</span>
                <span>Kodak Gold 200</span>
                <span>·</span>
                <span>35mm</span>
              </div>
            </div>

            {/* Right: Photographer Portrait */}
            <div className="lg:col-span-6 flex justify-center lg:justify-end">
              <div
                onClick={() => navigate('/portafolio')}
                className="group cursor-pointer overflow-hidden max-w-md w-full"
              >
                <img
                  src="/images/hero-photographer.jpg"
                  alt="JavaOnFilm fotografiando en 35mm"
                  className="w-full h-auto max-h-[520px] object-contain transition-transform duration-700 ease-out group-hover:scale-[1.02]"
                />
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* DYNAMIC FILMSTRIP MARQUEE */}
      <div className="border-y border-[#E6E1DA] py-3.5 overflow-hidden bg-[#F4F0EA]/50">
        <div className="animate-marquee flex items-center gap-8 text-[10px] font-mono uppercase tracking-[0.22em] text-[#6E6A63]">
          {[...Array(2)].map((_, i) => (
            <div key={i} className="flex items-center gap-8 shrink-0">
              <span>@javaonfilm</span>
              <span className="text-[#8C4A32]">·</span>
              <span>Portafolio 35mm</span>
              <span className="text-[#8C4A32]">·</span>
              <span>Olympus mju I</span>
              <span className="text-[#8C4A32]">·</span>
              <span>Kodak Gold 200</span>
              <span className="text-[#8C4A32]">·</span>
              <span>Cuadros de Viajes &amp; Caballos</span>
              <span className="text-[#8C4A32]">·</span>
            </div>
          ))}
        </div>
      </div>

      {/* SECTION 1: INSTAGRAM-STYLE PORTFOLIO FEED (@javaonfilm) */}
      <section className="max-w-7xl mx-auto px-4 sm:px-8 lg:px-12">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8 pb-4 border-b border-[#E6E1DA]">
          <div>
            <a
              href={STORE_CONFIG.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-[10px] font-mono uppercase tracking-[0.22em] text-[#8C4A32] hover:underline inline-flex items-center gap-1 mb-1"
            >
              <span>@javaonfilm</span>
              <ArrowUpRight className="w-3 h-3" />
            </a>
            <h2 className="text-3xl sm:text-4xl font-serif font-normal text-[#141413]">
              Portafolio
            </h2>
          </div>

          <Link
            to="/portafolio"
            className="text-xs font-mono uppercase tracking-[0.16em] text-[#141413] hover:text-[#8C4A32] inline-flex items-center gap-2 transition-colors"
          >
            <span>Ver feed completo ({feedPhotos.length})</span>
            <ArrowRight className="w-3.5 h-3.5 stroke-[1.5]" />
          </Link>
        </div>

        <div className="columns-2 md:columns-3 gap-3 sm:gap-5 space-y-3 sm:space-y-5">
          {feedPhotos.slice(0, 6).map((photo) => (
            <div
              key={photo.id}
              onClick={() => onOpenZoom(photo)}
              className="group relative overflow-hidden cursor-pointer break-inside-avoid bg-[#F4F0EA]"
            >
              <img
                src={photo.image}
                alt={photo.title}
                className="w-full h-auto block transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                loading="lazy"
              />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#141413]/55 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              <div className="absolute bottom-2.5 left-2.5 right-2.5 flex items-end justify-between gap-2 opacity-0 translate-y-1 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300">
                <div className="min-w-0 text-[#FAF8F5]">
                  <p className="font-serif text-sm sm:text-base leading-tight truncate">{photo.title}</p>
                  <p className="text-[9px] font-mono uppercase tracking-[0.14em] text-[#E6E1DA] truncate">{photo.location}</p>
                </div>
                {photo.productId && (
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      navigate(`/prints/${photo.productId}`);
                    }}
                    className="px-2 py-1 bg-[#FAF8F5] hover:bg-[#E6E1DA] text-[#141413] text-[9px] font-mono uppercase tracking-[0.14em] shrink-0"
                  >
                    Cuadro ↗
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* SECTION 2: PRINT & FRAMED SHOP (VIAJES & CABALLOS) */}
      <section id="cuadros" className="max-w-7xl mx-auto px-4 sm:px-8 lg:px-12">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-5 mb-10 pb-5 border-b border-[#E6E1DA]">
          <div>
            <span className="text-[10px] font-mono uppercase tracking-[0.22em] text-[#8C4A32] block mb-1">
              Venta a Pedido
            </span>
            <h2 className="text-3xl sm:text-4xl font-serif font-normal text-[#141413]">
              Cuadros · Viajes &amp; Caballos
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {SERIES_CATEGORIES.map((cat) => {
              const active = activeSeries === cat.id;
              return (
                <button
                  key={cat.id}
                  onClick={() => setActiveSeries(cat.id)}
                  className={`px-4 py-2 text-xs font-mono uppercase tracking-[0.16em] border transition-colors ${
                    active
                      ? 'bg-[#141413] text-[#FAF8F5] border-[#141413]'
                      : 'bg-transparent text-[#6E6A63] border-[#E6E1DA] hover:border-[#141413] hover:text-[#141413]'
                  }`}
                >
                  {cat.label}
                </button>
              );
            })}
          </div>
        </div>

        {filteredProducts.length === 0 ? (
          <div className="py-16 text-center space-y-4 border border-[#E6E1DA] bg-[#F4F0EA]/40 px-4">
            <p className="text-xl font-serif text-[#141413]">
              Próximamente cuadros de Caballos
            </p>
            <button
              onClick={() => setActiveSeries('all')}
              className="px-6 py-3 bg-[#141413] text-[#FAF8F5] text-xs font-mono uppercase tracking-[0.18em]"
            >
              Ver todos los cuadros
            </button>
          </div>
        ) : (
          <div className="columns-1 sm:columns-2 lg:columns-3 gap-8 space-y-8">
            {filteredProducts.map((product) => (
              <ProductCard key={product.id} product={product} onOpenZoom={onOpenZoom} />
            ))}
          </div>
        )}
      </section>

      {/* FORMATS & FRAMING SUMMARY */}
      <section className="max-w-7xl mx-auto px-4 sm:px-8 lg:px-12">
        <div className="border-y border-[#E6E1DA] py-12 sm:py-16 grid grid-cols-1 md:grid-cols-3 gap-8 sm:gap-10">
          
          <div className="space-y-2">
            <span className="text-[10px] font-mono uppercase tracking-[0.2em] text-[#8C4A32] block">
              01 / Lámina Fine Art
            </span>
            <h3 className="text-2xl font-serif font-normal text-[#141413]">
              Print sin marco
            </h3>
            <p className="text-xs text-[#6E6A63] font-light leading-relaxed">
              Impresión en papel de algodón en formatos 20×30 cm y 30×45 cm.
            </p>
            <span className="text-xs font-mono text-[#141413] block pt-1">
              Desde $24.000 CLP
            </span>
          </div>

          <div className="space-y-2">
            <span className="text-[10px] font-mono uppercase tracking-[0.2em] text-[#8C4A32] block">
              02 / Cuadro Listo
            </span>
            <h3 className="text-2xl font-serif font-normal text-[#141413]">
              Enmarcado a pedido
            </h3>
            <p className="text-xs text-[#6E6A63] font-light leading-relaxed">
              Moldura en madera natural, negro o blanco con paspartú. Medidas hasta 50×75 cm.
            </p>
            <span className="text-xs font-mono text-[#141413] block pt-1">
              Desde $52.000 CLP
            </span>
          </div>

          <div className="space-y-2 flex flex-col justify-between">
            <div className="space-y-2">
              <span className="text-[10px] font-mono uppercase tracking-[0.2em] text-[#8C4A32] block">
                03 / Encargos
              </span>
              <h3 className="text-2xl font-serif font-normal text-[#141413]">
                Medidas especiales
              </h3>
              <p className="text-xs text-[#6E6A63] font-light leading-relaxed">
                ¿Quieres encargar otra foto del portafolio o un tamaño distinto?
              </p>
            </div>
            <Link
              to="/contact"
              className="text-xs font-mono uppercase tracking-[0.16em] text-[#141413] hover:text-[#8C4A32] inline-flex items-center gap-1.5 pt-2 transition-colors"
            >
              <span>Escribir por WhatsApp</span>
              <ArrowUpRight className="w-3.5 h-3.5 stroke-[1.5]" />
            </Link>
          </div>

        </div>
      </section>

    </div>
  );
}
