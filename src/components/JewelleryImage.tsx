import { useEffect, useRef, useState } from 'react';
import { useLanguage } from '../contexts/LanguageContext';

export default function JewelleryImage({ src, alt, priority = false }: { src: string; alt: string; priority?: boolean }) {
  const [failed, setFailed] = useState(false);
  const image = useRef<HTMLImageElement>(null);
  const { tr } = useLanguage();
  useEffect(() => {
    // A prerendered image can fail before React attaches its error handler.
    if (image.current?.complete && image.current.naturalWidth === 0) setFailed(true);
  }, [src]);
  return failed
    ? (
      <div className="image-fallback" role="img" aria-label={alt}>
        <span>{tr('Gambar tidak dapat dimuatkan.', 'Image could not be loaded.')}</span>
        <span>{tr('Mesej kami untuk gambar koleksi.', 'Message us for collection photos.')}</span>
      </div>
    )
    : (
      <img
        ref={image}
        src={src}
        alt={alt}
        width="1200"
        height="1500"
        loading={priority ? 'eager' : 'lazy'}
        fetchPriority={priority ? 'high' : 'auto'}
        onError={() => setFailed(true)}
      />
    );
}
