import { useState } from 'react'

export default function ProductImage({ src, hoverSrc, alt, className = '' }) {
  const [hovered, setHovered] = useState(false)

  return (
    <div
      className={`relative overflow-hidden bg-gray-100 dark:bg-dark-border ${className}`}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      <img
        src={src}
        alt={alt}
        loading="lazy"
        className={`w-full h-full object-cover transition-all duration-500 ${hovered && hoverSrc ? 'opacity-0 scale-105' : 'opacity-100 scale-100'}`}
      />
      {hoverSrc && (
        <img
          src={hoverSrc}
          alt={alt}
          loading="lazy"
          className={`absolute inset-0 w-full h-full object-cover transition-all duration-500 ${hovered ? 'opacity-100 scale-100' : 'opacity-0 scale-95'}`}
        />
      )}
    </div>
  )
}
