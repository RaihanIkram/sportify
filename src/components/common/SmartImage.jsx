import { useState } from 'react';
import { ImageOff } from 'lucide-react';

export default function SmartImage({ src, alt, className = '', style = {}, fallbackText = 'Foto Olahraga Demo' }) {
  const [failed, setFailed] = useState(false);

  if (!src || failed) {
    return (
      <div className={`media-fallback ${className}`} style={style} role="img" aria-label={alt}>
        <ImageOff size={26} />
        <span>{fallbackText}</span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      className={`media-cover ${className}`}
      style={style}
      loading="lazy"
      onError={() => setFailed(true)}
    />
  );
}
