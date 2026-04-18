import React from 'react';

export interface AvatarProps {
  src?: string;
  alt: string;
  size?: 'sm' | 'md' | 'lg';
  fallback?: string;
  className?: string;
}

const sizeClasses = {
  sm: 'w-8 h-8 text-sm',
  md: 'w-10 h-10 text-base',
  lg: 'w-16 h-16 text-xl',
};

export const Avatar: React.FC<AvatarProps> = ({ src, alt, size = 'md', fallback, className = '' }) => {
  return (
    <div
      className={`inline-flex items-center justify-center rounded-full bg-gray-200 text-text overflow-hidden ${sizeClasses[size]} ${className}`}
      aria-label={alt}
    >
      {src ? (
        <img src={src} alt={alt} className="w-full h-full object-cover" />
      ) : (
        <span className="font-medium">{fallback || alt.charAt(0).toUpperCase()}</span>
      )}
    </div>
  );
};