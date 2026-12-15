import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Maximize2, ArrowUpRight } from 'lucide-react';

export default function ProductCard({ product, onOpenZoom }) {
  const navigate = useNavigate();

  const placeName = product.place || product.location?.split(',')[0] || '';
  const countryName = product.country || product.location?.split(',')[1]?.trim() || '';

  return (
    <article className="group flex flex-col break-inside-avoid">
      
      {/* Clean Photo — Uncropped in its natural proportion */}
      <div
        onClick={() => navigate(`/prints/${product.id}`)}
        className="relative overflow-hidden cursor-pointer bg-[#F4F0EA]"
      >
        <img
          src={product.image}
          alt={product.title}
          className="w-full h-auto block transition-transform duration-700 ease-out group-hover:scale-[1.03]"
          loading="lazy"
        />

        {/* Subtle dark gradient on hover for action legibility */}
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#141413]/45 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

        {/* Zoom Button */}
        <button
          onClick={(e) => {
            e.stopPropagation();
            onOpenZoom(product);
          }}
          className="absolute top-3 right-3 p-1.5 bg-[#FAF8F5]/85 backdrop-blur-sm text-[#141413] opacity-80 sm:opacity-0 sm:group-hover:opacity-100 transition-all duration-300 hover:bg-[#141413] hover:text-[#FAF8F5]"
          title="Ver en pantalla completa"
        >
          <Maximize2 className="w-3.5 h-3.5 stroke-[1.5]" />
        </button>

        {/* Quick action badge on hover */}
        <div className="pointer-events-none absolute bottom-3 left-3 right-3 flex items-center justify-between text-[#FAF8F5] opacity-0 translate-y-2 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300">
          <span className="text-[10px] font-mono uppercase tracking-[0.18em]">
            Configurar cuadro
          </span>
          <ArrowUpRight className="w-3.5 h-3.5 stroke-[1.5]" />
        </div>
      </div>

      {/* Minimal Portfolio & Print Label */}
      <div className="pt-3.5 flex items-baseline justify-between gap-3">
        <div className="min-w-0">
          <Link to={`/prints/${product.id}`} className="block">
            <h3 className="text-xl sm:text-2xl font-serif font-normal text-[#141413] group-hover:text-[#8C4A32] transition-colors truncate">
              {product.title}
            </h3>
          </Link>
          <p className="text-[10px] sm:text-[11px] font-mono text-[#6E6A63] tracking-[0.08em] uppercase mt-0.5 truncate">
            {placeName}, {countryName} · {product.year}
          </p>
        </div>

        <div className="text-right shrink-0">
          <span className="text-[9px] font-mono uppercase tracking-[0.14em] text-[#9C968E] block">
            Cuadro desde
          </span>
          <span className="text-[11px] sm:text-xs font-mono text-[#141413] whitespace-nowrap">
            ${(product.price || 24000).toLocaleString('es-CL')} CLP
          </span>
        </div>
      </div>

    </article>
  );
}
