import React, { useState, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { STORE_CONFIG } from '../data/products';
import { useInstagramFeed } from '../hooks/useInstagramFeed';
import { FilmCanisterIcon } from '../components/Header';
import { ArrowUpRight, Maximize2 } from 'lucide-react';

export default function Portfolio({ onOpenZoom }) {
  const navigate = useNavigate();
  const { photos: feedPhotos, loading, isLive } = useInstagramFeed();
  const [filter, setFilter] = useState('all'); // 'all' | 'prints'

  const photos = useMemo(() => {
    if (filter === 'prints') {
      return feedPhotos.filter((p) => Boolean(p.productId));
    }
    return feedPhotos;
  }, [filter, feedPhotos]);

  return (
    <div className="pb-20 sm:pb-28 pt-8 sm:pt-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-8 lg:px-12 space-y-10">
        
        {/* Instagram-style Profile Header */}
        <div className="border-b border-[#E6E1DA] pb-8 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="flex items-center gap-4 sm:gap-5">
            <div className="w-14 h-14 sm:w-16 sm:h-16 border border-[#E6E1DA] bg-[#F4F0EA] flex items-center justify-center text-[#141413] shrink-0">
              <FilmCanisterIcon className="w-8 h-8" />
            </div>
            <div className="space-y-1">
              <div className="flex flex-wrap items-center gap-3">
                <h1 className="text-2xl sm:text-3xl font-serif font-normal text-[#141413]">
                  @javaonfilm
                </h1>
                <a
                  href={STORE_CONFIG.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[10px] font-mono uppercase tracking-[0.16em] text-[#8C4A32] hover:underline inline-flex items-center gap-1"
                >
                  <span>{isLive ? 'Instagram conectado' : 'Instagram'}</span>
                  <ArrowUpRight className="w-3 h-3" />
                </a>
              </div>
              <p className="text-xs sm:text-sm text-[#6E6A63] font-light">
                Mis rollos en 35mm: fotos del día a día, viajes y caballos. Algunas disponibles para enmarcar.
              </p>
            </div>
          </div>

          {/* Filter: Todas las fotos / Solo disponibles en cuadro */}
          <div className="flex items-center gap-2 shrink-0">
            <button
              onClick={() => setFilter('all')}
              className={`px-4 py-2 text-xs font-mono uppercase tracking-[0.16em] border transition-colors ${
                filter === 'all'
                  ? 'bg-[#141413] text-[#FAF8F5] border-[#141413]'
                  : 'bg-transparent text-[#6E6A63] border-[#E6E1DA] hover:border-[#141413] hover:text-[#141413]'
              }`}
            >
              Todas ({feedPhotos.length})
            </button>
            <button
              onClick={() => setFilter('prints')}
              className={`px-4 py-2 text-xs font-mono uppercase tracking-[0.16em] border transition-colors ${
                filter === 'prints'
                  ? 'bg-[#141413] text-[#FAF8F5] border-[#141413]'
                  : 'bg-transparent text-[#6E6A63] border-[#E6E1DA] hover:border-[#141413] hover:text-[#141413]'
              }`}
            >
              En Cuadro
            </button>
          </div>
        </div>

        {/* Uncropped Instagram-style Masonry Feed */}
        <div className="columns-2 md:columns-3 gap-3 sm:gap-5 space-y-3 sm:space-y-5 animate-fade-up">
          {photos.map((photo) => (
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

              {/* Subtle Hover Overlay */}
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#141413]/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

              {/* Top right zoom indicator */}
              <div className="pointer-events-none absolute top-2.5 right-2.5 p-1.5 bg-[#FAF8F5]/85 text-[#141413] opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <Maximize2 className="w-3 h-3 stroke-[1.5]" />
              </div>

              {/* Bottom caption + badge if purchasable as frame */}
              <div className="absolute bottom-2.5 left-2.5 right-2.5 flex items-end justify-between gap-2 opacity-0 translate-y-1 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300">
                <div className="min-w-0 text-[#FAF8F5]">
                  <p className="font-serif text-sm sm:text-base leading-tight truncate">
                    {photo.title}
                  </p>
                  <p className="text-[9px] font-mono uppercase tracking-[0.14em] text-[#E6E1DA] truncate">
                    {photo.location}
                  </p>
                </div>

                {photo.productId && (
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      navigate(`/prints/${photo.productId}`);
                    }}
                    className="px-2.5 py-1 bg-[#FAF8F5] hover:bg-[#E6E1DA] text-[#141413] text-[9px] font-mono uppercase tracking-[0.14em] shrink-0 inline-flex items-center gap-1"
                  >
                    <span>Cuadro</span>
                    <ArrowUpRight className="w-2.5 h-2.5" />
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>

      </div>
    </div>
  );
}
