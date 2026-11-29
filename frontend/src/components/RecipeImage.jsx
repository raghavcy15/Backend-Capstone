import { useState } from 'react';

export default function RecipeImage({ src, alt, className = '' }) {
  const [failed, setFailed] = useState(!src);
  if (failed) {
    return <div className={`image-placeholder ${className}`} role="img" aria-label={alt || 'Recipe image unavailable'}>🍲</div>;
  }
  return <img className={className} src={src} alt={alt} loading="lazy" onError={() => setFailed(true)} />;
}
