import React, { useState, useRef, useMemo } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { PRODUCTS, SERIES_CATEGORIES, STORE_CONFIG } from '../data/products';
import { useInstagramFeed } from '../hooks/useInstagramFeed';
import { ArrowRight, ArrowLeft, ArrowUpRight, Maximize2 } from 'lucide-react';

export default function Home({ onOpenZoom }) {
  const navigate = useNavigate();
  const { photos: feedPhotos } = useInstagramFeed();
  const [activeSeries, setActiveSeries] = useState('all');
  const carouselRef = useRef(null);

  const filteredProducts = useMemo(() => {
    return PRODUCTS.filter((p) => activeSeries === 'all' || p.series === activeSeries);
  }, [activeSeries]);

  const scrollCarousel = (direction) => {
    if (!carouselRef.current) return;
    const scrollAmount = carouselRef.current.clientWidth * 0.75;
    carouselRef.current.scrollBy({
      left: direction === 'left' ? -scrollAmount : scrollAmount,
      behavior: 'smooth'
    });
  };

  return (
    <div className="space-y-20 sm:space-y-28 pb-20 sm:pb-28">

      {/* 1. HERO — CERCANO Y PROFESIONAL (TU FOTO + DOS CAMINOS CLAROS) */}
      <section className="pt-8 pb-12 sm:pt-14 sm:pb-20 border-b border-[#E6E1DA]">
        <div className="max-w-7xl mx-auto px-4 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center">
            
            {/* Left: Personal & Clear Intro */}
            <div className="lg:col-span-6 space-y-7 animate-fade-up">
              <div className="space-y-3">
                <span className="text-[10px] font-mono uppercase tracking-[0.22em] text-[#8C4A32] block">
                  JavaOnFilm · Fotografía Analógica 35mm
                </span>
                <h1 className="text-4xl sm:text-5xl lg:text-[56px] font-serif font-normal tracking-tight text-[#141413] leading-[1.08]">
                  Viajes y caballos en película de 35mm.
                </h1>
              </div>

              <p className="text-sm sm:text-base text-[#6E6A63] leading-relaxed max-w-md font-light">
                Fotografío con mi cámara análoga en viajes y en equitación. Aquí puedes recorrer todos mis rollos de Instagram o encargar tus capturas favoritas en papel Fine Art y enmarcadas a medida.
              </p>

              {/* Two Clear Entry Points */}
              <div className="pt-1 flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5">
                <Link
                  to="/prints"
                  className="px-7 py-4 bg-[#141413] hover:bg-[#2A2A28] text-[#FAF8F5] text-xs font-mono uppercase tracking-[0.18em] transition-colors inline-flex items-center justify-center gap-3 group"
                >
                  <span>Ver Cuadros en Venta</span>
                  <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform stroke-[1.5]" />
                </Link>
                <Link
                  to="/rollos"
                  className="px-7 py-4 border border-[#E6E1DA] hover:border-[#141413] text-[#141413] text-xs font-mono uppercase tracking-[0.18em] transition-colors inline-flex items-center justify-center gap-2"
                >
                  <span>Explorar Rollos (@javaonfilm)</span>
                </Link>
              </div>

              <div className="pt-6 flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-[#E6E1DA] text-[11px] font-mono text-[#6E6A63]">
                <span>Olympus mju I</span>
                <span>·</span>
                <span>Kodak Gold 200</span>
                <span>·</span>
                <span>Hechos a pedido en Chile</span>
              </div>
            </div>

            {/* Right: Your Portrait */}
            <div className="lg:col-span-6 flex justify-center lg:justify-end">
              <div
                onClick={() => navigate('/about')}
                className="group cursor-pointer overflow-hidden max-w-md w-full"
              >
                <img
                  src="/images/hero-photographer.jpg"
                  alt="JavaOnFilm fotografiando en 35mm"
                  className="w-full h-auto max-h-[500px] object-contain transition-transform duration-700 ease-out group-hover:scale-[1.015]"
                />
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* 2. HORIZONTAL SLIDING GALLERY — VENTA DE CUADROS */}
      <section className="max-w-7xl mx-auto px-4 sm:px-8 lg:px-12 space-y-8">
        
        {/* Header + Filter + Carousel Controls */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-5 pb-5 border-b border-[#E6E1DA]">
          <div className="space-y-1">
            <span className="text-[10px] font-mono uppercase tracking-[0.22em] text-[#8C4A32] block">
              Ediciones Fine Art &amp; Enmarcados
            </span>
            <h2 className="text-3xl sm:text-4xl font-serif font-normal text-[#141413]">
              Cuadros Disponibles
            </h2>
          </div>

          <div className="flex flex-wrap items-center justify-between md:justify-end gap-4">
            {/* Filter Pills */}
            <div className="flex items-center gap-2">
              {SERIES_CATEGORIES.map((cat) => {
                const active = activeSeries === cat.id;
                return (
                  <button
                    key={cat.id}
                    onClick={() => setActiveSeries(cat.id)}
                    className={`px-3.5 py-2 text-[11px] font-mono uppercase tracking-[0.15em] border transition-colors ${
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

            {/* Desktop Arrow Controls */}
            <div className="hidden sm:flex items-center gap-2">
              <button
                onClick={() => scrollCarousel('left')}
                className="w-9 h-9 border border-[#E6E1DA] hover:border-[#141413] flex items-center justify-center text-[#141413] transition-colors"
                aria-label="Deslizar a la izquierda"
              >
                <ArrowLeft className="w-4 h-4 stroke-[1.5]" />
              </button>
              <button
                onClick={() => scrollCarousel('right')}
                className="w-9 h-9 border border-[#E6E1DA] hover:border-[#141413] flex items-center justify-center text-[#141413] transition-colors"
                aria-label="Deslizar a la derecha"
              >
                <ArrowRight className="w-4 h-4 stroke-[1.5]" />
              </button>
            </div>
          </div>
        </div>

        {/* Horizontal Carousel */}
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
          <div
            ref={carouselRef}
            className="flex gap-6 sm:gap-8 overflow-x-auto snap-x snap-mandatory scroll-smooth no-scrollbar pb-2"
          >
            {filteredProducts.map((product) => (
              <article
                key={product.id}
                className="group shrink-0 w-[80vw] sm:w-[46%] lg:w-[31%] snap-start flex flex-col justify-between"
              >
                <div>
                  {/* Clean Photo Viewport */}
                  <div
                    onClick={() => navigate(`/prints/${product.id}`)}
                    className="relative overflow-hidden cursor-pointer bg-[#F4F0EA] h-[340px] sm:h-[380px] flex items-center justify-center p-5 sm:p-6 transition-colors group-hover:bg-[#EFEAE2]"
                  >
                    <img
                      src={product.image}
                      alt={product.title}
                      className="max-w-full max-h-full w-auto h-auto object-contain transition-transform duration-700 ease-out group-hover:scale-[1.03] shadow-[0_10px_28px_rgba(20,20,19,0.14)]"
                      loading="lazy"
                    />

                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        onOpenZoom(product);
                      }}
                      className="absolute top-3 right-3 p-1.5 bg-[#FAF8F5]/85 text-[#141413] opacity-80 sm:opacity-0 sm:group-hover:opacity-100 transition-opacity duration-300 hover:bg-[#141413] hover:text-[#FAF8F5]"
                      title="Ver en pantalla completa"
                    >
                      <Maximize2 className="w-3.5 h-3.5 stroke-[1.5]" />
                    </button>
                  </div>

                  {/* Metadata */}
                  <div className="pt-4 flex items-baseline justify-between gap-3">
                    <div className="min-w-0">
                      <Link to={`/prints/${product.id}`} className="block">
                        <h3 className="text-xl sm:text-2xl font-serif font-normal text-[#141413] group-hover:text-[#8C4A32] transition-colors truncate">
                          {product.title}
                        </h3>
                      </Link>
                      <p className="text-[10px] sm:text-[11px] font-mono text-[#6E6A63] tracking-[0.08em] uppercase mt-0.5 truncate">
                        {product.location} · {product.year}
                      </p>
                    </div>

                    <div className="text-right shrink-0">
                      <span className="text-[9px] font-mono uppercase tracking-[0.14em] text-[#9C968E] block">
                        Desde
                      </span>
                      <span className="text-xs font-mono text-[#141413] whitespace-nowrap">
                        ${(product.price || 24000).toLocaleString('es-CL')} CLP
                      </span>
                    </div>
                  </div>
                </div>

                {/* Direct Configure CTA */}
                <Link
                  to={`/prints/${product.id}`}
                  className="mt-4 pt-3 border-t border-[#E6E1DA] flex items-center justify-between text-[11px] font-mono uppercase tracking-[0.16em] text-[#141413] group-hover:text-[#8C4A32] transition-colors"
                >
                  <span>Elegir medida y marco</span>
                  <ArrowUpRight className="w-3.5 h-3.5 stroke-[1.5]" />
                </Link>
              </article>
            ))}
          </div>
        )}

        {/* Mobile hint + Link to full catalog */}
        <div className="flex items-center justify-between pt-2 text-[11px] font-mono text-[#6E6A63]">
          <span className="sm:hidden uppercase tracking-[0.14em] text-[#9C968E]">
            Desliza para ver más →
          </span>
          <Link
            to="/prints"
            className="ml-auto uppercase tracking-[0.16em] text-[#141413] hover:text-[#8C4A32] inline-flex items-center gap-1.5 transition-colors"
          >
            <span>Ver catálogo completo</span>
            <ArrowRight className="w-3.5 h-3.5 stroke-[1.5]" />
          </Link>
        </div>
      </section>

      {/* 3. COMO FUNCIONA LA VENTA (CERCANO Y CLARO) */}
      <section className="max-w-7xl mx-auto px-4 sm:px-8 lg:px-12">
        <div className="border-y border-[#E6E1DA] py-12 sm:py-16 grid grid-cols-1 md:grid-cols-3 gap-8 sm:gap-10">
          
          <div className="space-y-2">
            <span className="text-[10px] font-mono uppercase tracking-[0.2em] text-[#8C4A32] block">
              01 / La Fotografía
            </span>
            <h3 className="text-2xl font-serif font-normal text-[#141413]">
              35mm sin filtros
            </h3>
            <p className="text-xs text-[#6E6A63] font-light leading-relaxed">
              Cada imagen viene de un negativo original revelado en laboratorio y se imprime en papel Fine Art de algodón.
            </p>
          </div>

          <div className="space-y-2">
            <span className="text-[10px] font-mono uppercase tracking-[0.2em] text-[#8C4A32] block">
              02 / A Tu Medida
            </span>
            <h3 className="text-2xl font-serif font-normal text-[#141413]">
              Print o enmarcado
            </h3>
            <p className="text-xs text-[#6E6A63] font-light leading-relaxed">
              Elige lámina sola desde $24.000 CLP o cuadro enmarcado en madera, negro o blanco desde $52.000 CLP.
            </p>
          </div>

          <div className="space-y-2">
            <span className="text-[10px] font-mono uppercase tracking-[0.2em] text-[#8C4A32] block">
              03 / Trato Directo
            </span>
            <h3 className="text-2xl font-serif font-normal text-[#141413]">
              Encargo por WhatsApp
            </h3>
            <p className="text-xs text-[#6E6A63] font-light leading-relaxed">
              Coordinamos directamente la disponibilidad, el tamaño ideal para tu espacio y el envío a todo Chile.
            </p>
          </div>

        </div>
      </section>

      {/* 4. INSTAGRAM FEED PREVIEW (@javaonfilm) — HORIZONTAL STRIP */}
      <section className="max-w-7xl mx-auto px-4 sm:px-8 lg:px-12 space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-4 border-b border-[#E6E1DA]">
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
            <h2 className="text-2xl sm:text-3xl font-serif font-normal text-[#141413]">
              Últimos Rollos
            </h2>
          </div>

          <Link
            to="/rollos"
            className="text-xs font-mono uppercase tracking-[0.16em] text-[#141413] hover:text-[#8C4A32] inline-flex items-center gap-2 transition-colors"
          >
            <span>Ver todos los rollos</span>
            <ArrowRight className="w-3.5 h-3.5 stroke-[1.5]" />
          </Link>
        </div>

        <div className="flex gap-4 overflow-x-auto snap-x snap-mandatory no-scrollbar pb-2">
          {feedPhotos.slice(0, 8).map((photo) => (
            <div
              key={photo.id}
              onClick={() => onOpenZoom(photo)}
              className="group relative shrink-0 w-[55vw] sm:w-[32%] lg:w-[23%] snap-start cursor-pointer overflow-hidden bg-[#F4F0EA]"
            >
              <img
                src={photo.image}
                alt={photo.title}
                className="w-full h-[240px] sm:h-[260px] object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                loading="lazy"
              />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#141413]/50 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              <div className="pointer-events-none absolute bottom-2.5 left-2.5 right-2.5 text-[#FAF8F5] opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <p className="font-serif text-sm truncate">{photo.title}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

    </div>
  );
}
