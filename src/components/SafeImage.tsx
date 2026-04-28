/**
 * Componente de Imagem Seguro e Otimizado
 * Trata erros de carregamento, implementa lazy loading e garante acessibilidade.
 */

import React, { useState } from 'react';
import { motion } from 'motion/react';

interface SafeImageProps extends React.ImgHTMLAttributes<HTMLImageElement> {
  src: string;
  alt?: string;
  className?: string;
  fallbackUrl?: string;
}

export default function SafeImage({ 
  src, 
  alt = 'Lumière Pâtisserie', 
  className, 
  fallbackUrl = 'https://images.unsplash.com/photo-1558961363-fa8fdf82db35?q=80&w=800&auto=format&fit=crop',
  ...props 
}: SafeImageProps) {
  const [isLoaded, setIsLoaded] = useState(false);
  const [error, setError] = useState(false);

  return (
    <div className={`relative overflow-hidden ${className}`}>
      <motion.img
        src={error ? fallbackUrl : src}
        alt={alt}
        onLoad={() => setIsLoaded(true)}
        onError={() => setError(true)}
        loading="lazy"
        initial={{ opacity: 0, scale: 1.05 }}
        animate={{ 
          opacity: isLoaded ? 1 : 0, 
          scale: isLoaded ? 1 : 1.05 
        }}
        transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
        className="w-full h-full object-cover"
        {...props}
      />
      {!isLoaded && (
        <div className="absolute inset-0 bg-brand-beige animate-pulse" />
      )}
    </div>
  );
}
