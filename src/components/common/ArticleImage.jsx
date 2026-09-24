import React, { useState, useEffect } from 'react';
import { getImageFileFromDB } from '@/utils/imageStorage';

const ArticleImage = ({
  src,
  alt = 'Gambar Artikel Ensiklopedia Lampung',
  style = {},
  className = '',
  fallbackSrc = '/images/siger_lampung.png'
}) => {
  const [resolvedSrc, setResolvedSrc] = useState(fallbackSrc);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;
    let objectUrl = null;

    const resolveImage = async () => {
      setLoading(true);
      if (!src) {
        if (active) {
          setResolvedSrc(fallbackSrc);
          setLoading(false);
        }
        return;
      }

      if (typeof src === 'string' && src.startsWith('indexeddb://')) {
        const id = src.replace('indexeddb://', '');
        try {
          const blob = await getImageFileFromDB(id);
          if (active && blob) {
            objectUrl = URL.createObjectURL(blob);
            setResolvedSrc(objectUrl);
          } else if (active) {
            setResolvedSrc(fallbackSrc);
          }
        } catch (e) {
          console.error('Error resolving IndexedDB image:', e);
          if (active) setResolvedSrc(fallbackSrc);
        }
      } else {
        if (active) setResolvedSrc(src);
      }
      if (active) setLoading(false);
    };

    resolveImage();

    return () => {
      active = false;
      if (objectUrl) {
        URL.revokeObjectURL(objectUrl);
      }
    };
  }, [src, fallbackSrc]);

  return (
    <img
      src={resolvedSrc}
      alt={alt}
      className={className}
      style={{
        ...style,
        opacity: loading ? 0.6 : 1,
        transition: 'opacity 0.2s ease'
      }}
      onError={(e) => {
        if (e.target.src !== fallbackSrc) {
          e.target.src = fallbackSrc;
        }
      }}
    />
  );
};

export default ArticleImage;
