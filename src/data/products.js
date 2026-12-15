/**
 * BASE DE DATOS DE FOTOGRAFÍAS Y CUADROS - JavaOnFilm
 * ===================================================
 * - PRODUCTS: Fotografías seleccionadas disponibles para venta como Print o Cuadro Enmarcado.
 * - PORTFOLIO_PHOTOS: Todas las fotografías del feed @javaonfilm (incluye fotos personales y cuadros).
 */

export const FORMAT_OPTIONS = [
  { id: "print-20x30", type: "print", label: "Print 20×30 cm", priceCLP: 24000, requiresFrame: false },
  { id: "print-30x45", type: "print", label: "Print 30×45 cm", priceCLP: 34000, requiresFrame: false },
  { id: "frame-30x45", type: "frame", label: "Enmarcado 30×45 cm", priceCLP: 52000, requiresFrame: true },
  { id: "frame-40x60", type: "frame", label: "Enmarcado 40×60 cm", priceCLP: 68000, requiresFrame: true },
  { id: "frame-50x75", type: "frame", label: "Enmarcado 50×75 cm", priceCLP: 85000, requiresFrame: true }
];

export const FRAME_OPTIONS = [
  { id: "black", name: "Negro", colorHex: "#141413" },
  { id: "natural-wood", name: "Madera", colorHex: "#7D5A3F" },
  { id: "white", name: "Blanco", colorHex: "#FFFFFF" }
];

export const SERIES_CATEGORIES = [
  { id: "all", label: "Todo" },
  { id: "viajes", label: "Viajes" },
  { id: "caballos", label: "Caballos" }
];

export const PRODUCTS = [
  {
    id: "arraialdocabo-02",
    series: "viajes",
    seriesLabel: "Viajes",
    title: "Arraial do Cabo",
    place: "Arraial do Cabo",
    country: "Brasil",
    location: "Arraial do Cabo, Brasil",
    year: "2025",
    film: "Kodak Gold 200",
    camera: "Olympus mju I",
    orientation: "vertical",
    image: "/images/ArraialDoCabo.jpeg",
    price: 24000
  },
  {
    id: "pandeazucar-06",
    series: "viajes",
    seriesLabel: "Viajes",
    title: "Pan de Azúcar",
    place: "Pan de Azúcar",
    city: "Río de Janeiro",
    country: "Brasil",
    location: "Río de Janeiro, Brasil",
    year: "2024",
    film: "Kodak Gold 200",
    camera: "Olympus mju I",
    orientation: "vertical",
    image: "/images/PandeAzucar.jpeg",
    price: 24000
  },
  {
    id: "cisnes-04",
    series: "viajes",
    seriesLabel: "Viajes",
    title: "Cisnes",
    place: "Jardín Botánico",
    country: "Chile",
    location: "Jardín Botánico, Chile",
    year: "2024",
    film: "Kodak Gold 200",
    camera: "Olympus mju I",
    orientation: "horizontal",
    image: "/images/Cisnes.jpeg",
    price: 24000
  }
];

export const PORTFOLIO_PHOTOS = [
  {
    id: "pf-arraial",
    title: "Arraial do Cabo",
    location: "Arraial do Cabo, Brasil",
    year: "2025",
    film: "Kodak Gold 200",
    camera: "Olympus mju I",
    image: "/images/ArraialDoCabo.jpeg",
    productId: "arraialdocabo-02"
  },
  {
    id: "pf-caballo",
    title: "Tarde de equitación",
    location: "Chile",
    year: "2025",
    film: "Kodak Gold 200",
    camera: "Olympus mju I",
    image: "/images/about-horse-film.jpg"
  },
  {
    id: "pf-pandeazucar",
    title: "Pan de Azúcar",
    location: "Río de Janeiro, Brasil",
    year: "2024",
    film: "Kodak Gold 200",
    camera: "Olympus mju I",
    image: "/images/PandeAzucar.jpeg",
    productId: "pandeazucar-06"
  },
  {
    id: "pf-avion",
    title: "En ruta",
    location: "Vuelo al atardecer",
    year: "2025",
    film: "Kodak Gold 200",
    camera: "Olympus mju I",
    image: "/images/about-plane-sunset.jpg"
  },
  {
    id: "pf-cisnes",
    title: "Cisnes",
    location: "Jardín Botánico, Chile",
    year: "2024",
    film: "Kodak Gold 200",
    camera: "Olympus mju I",
    image: "/images/Cisnes.jpeg",
    productId: "cisnes-04"
  },
  {
    id: "pf-studio",
    title: "Detrás del lente",
    location: "Santiago, Chile",
    year: "2024",
    film: "35mm B&W",
    camera: "35mm",
    image: "/images/hero-photographer.jpg"
  },
  {
    id: "pf-rollos",
    title: "Olympus mju I & Kodak Gold",
    location: "Archivo 35mm",
    year: "2025",
    film: "Kodak Gold 200",
    camera: "Olympus mju I",
    image: "/images/about-camera-film.jpg"
  }
];

export const STORE_CONFIG = {
  storeName: "JavaOnFilm",
  whatsAppNumber: "56968449779",
  instagramUrl: "https://instagram.com/javaonfilm",
  // URL JSON de Behold.so para sincronizar @javaonfilm automáticamente:
  instagramFeedUrl: "https://feeds.behold.so/uHYUEqjdCCjygvczJ3Fq",
  email: "javaonfilm@gmail.com"
};
