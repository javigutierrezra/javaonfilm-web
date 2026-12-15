import { useState, useEffect } from 'react';
import { PORTFOLIO_PHOTOS, STORE_CONFIG } from '../data/products';

/**
 * Normaliza posts provenientes de Behold.so (JSON feed) o de Instagram Graph API
 * al formato usado por Rollos de JavaOnFilm.
 * Expande álbumes/carruseles para mostrar todas las fotografías individuales.
 */
function normalizeInstagramPosts(rawData) {
  const items = Array.isArray(rawData)
    ? rawData
    : Array.isArray(rawData?.posts)
    ? rawData.posts
    : Array.isArray(rawData?.data)
    ? rawData.data
    : [];

  const result = [];

  items.forEach((item, index) => {
    const rawCaption = item.prunedCaption || item.caption || '';
    const firstLine = rawCaption.split('\n')[0]?.trim();
    const title = firstLine
      ? firstLine.length > 46
        ? `${firstLine.slice(0, 46)}…`
        : firstLine
      : `35mm · #${index + 1}`;

    const year = item.timestamp
      ? new Date(item.timestamp).getFullYear().toString()
      : '35mm';

    const permalink = item.permalink || STORE_CONFIG.instagramUrl;

    // Si es un carrusel con múltiples fotos, agregamos cada imagen
    if (Array.isArray(item.children) && item.children.length > 0) {
      item.children.forEach((child, childIdx) => {
        const childImage =
          child.sizes?.large?.mediaUrl ||
          child.sizes?.medium?.mediaUrl ||
          child.sizes?.full?.mediaUrl ||
          (child.mediaType === 'VIDEO' || child.media_type === 'VIDEO'
            ? child.thumbnailUrl || child.thumbnail_url
            : child.mediaUrl || child.media_url);

        if (!childImage) return;

        result.push({
          id: child.id || `${item.id || index}-${childIdx}`,
          title,
          location: '@javaonfilm',
          year,
          film: '35mm',
          image: childImage,
          permalink
        });
      });
      return;
    }

    const image =
      item.sizes?.large?.mediaUrl ||
      item.sizes?.medium?.mediaUrl ||
      item.sizes?.full?.mediaUrl ||
      (item.mediaType === 'VIDEO' || item.media_type === 'VIDEO'
        ? item.thumbnailUrl || item.thumbnail_url
        : item.mediaUrl || item.media_url);

    if (!image) return;

    result.push({
      id: item.id || `ig-${index}`,
      title,
      location: '@javaonfilm',
      year,
      film: '35mm',
      image,
      permalink
    });
  });

  return result;
}

export function useInstagramFeed() {
  const feedUrl =
    import.meta.env.VITE_INSTAGRAM_FEED_URL || STORE_CONFIG.instagramFeedUrl;

  const [photos, setPhotos] = useState(PORTFOLIO_PHOTOS);
  const [loading, setLoading] = useState(Boolean(feedUrl));
  const [isLive, setIsLive] = useState(false);

  useEffect(() => {
    if (!feedUrl) {
      setPhotos(PORTFOLIO_PHOTOS);
      setLoading(false);
      setIsLive(false);
      return;
    }

    let cancelled = false;
    setLoading(true);

    fetch(feedUrl)
      .then((res) => {
        if (!res.ok) throw new Error('Error al cargar feed de Instagram');
        return res.json();
      })
      .then((data) => {
        if (cancelled) return;
        const normalized = normalizeInstagramPosts(data);
        if (normalized.length > 0) {
          setPhotos(normalized);
          setIsLive(true);
        } else {
          setPhotos(PORTFOLIO_PHOTOS);
          setIsLive(false);
        }
      })
      .catch(() => {
        if (cancelled) return;
        setPhotos(PORTFOLIO_PHOTOS);
        setIsLive(false);
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });

    return () => {
      cancelled = true;
    };
  }, [feedUrl]);

  return { photos, loading, isLive };
}
