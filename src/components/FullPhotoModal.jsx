import React, { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { X, ArrowUpRight } from 'lucide-react';

export default function FullPhotoModal({ product, onClose }) {
  const navigate = useNavigate();

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    if (product) {
      window.addEventListener('keydown', handleKeyDown);
    }
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [product, onClose]);

  if (!product) return null;

  // Determines if this photo can be configured & purchased as a print/frame
  const purchasableId = product.productId || (product.price ? product.id : null);

  return (
    <div
      className="fixed inset-0 z-50 bg-[#141413]/95 backdrop-blur-sm flex flex-col items-center justify-center p-4 sm:p-10"
      onClick={onClose}
    >
      <div
        className="relative max-w-5xl w-full flex flex-col items-center"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close Button */}
        <div className="w-full flex justify-end mb-3">
          <button
            onClick={onClose}
            className="text-[#9C968E] hover:text-[#FAF8F5] transition flex items-center gap-1.5 text-[10px] font-mono uppercase tracking-[0.2em] py-1 px-2"
          >
            <span>Cerrar</span>
            <X className="w-4 h-4 stroke-[1.25]" />
          </button>
        </div>

        {/* Clean Uncropped Full Resolution Photo */}
        <img
          src={product.image}
          alt={product.title}
          className="max-h-[70vh] w-auto max-w-full object-contain shadow-2xl"
        />

        {/* Caption & Optional Buy Print CTA */}
        <div className="mt-5 text-center space-y-3 px-2">
          <div className="space-y-0.5">
            <h3 className="text-xl sm:text-2xl font-serif font-normal text-[#FAF8F5]">
              {product.title}
            </h3>
            <p className="text-[10px] sm:text-[11px] font-mono text-[#9C968E] uppercase tracking-[0.14em]">
              {product.location} · {product.year} {product.film ? `· ${product.film}` : ''}
            </p>
          </div>

          {purchasableId && (
            <button
              onClick={() => {
                onClose();
                navigate(`/prints/${purchasableId}`);
              }}
              className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#FAF8F5] hover:bg-[#E6E1DA] text-[#141413] text-[10px] font-mono uppercase tracking-[0.18em] transition-colors"
            >
              <span>Disponible en cuadro · Configurar</span>
              <ArrowUpRight className="w-3.5 h-3.5 stroke-[1.5]" />
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
