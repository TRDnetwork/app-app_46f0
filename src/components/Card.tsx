import React from 'react';

export interface CardProps {
  header?: React.ReactNode;
  children: React.ReactNode;
  footer?: React.ReactNode;
  className?: string;
}

export const Card: React.FC<CardProps> = ({ header, children, footer, className = '' }) => {
  return (
    <div
      className={`bg-surface rounded-xl shadow-sm border border-gray-100 overflow-hidden transition-all duration-300 hover:shadow-md ${className}`}
    >
      {header && <div className="px-5 py-4 border-b border-gray-100">{header}</div>}
      <div className="p-5">{children}</div>
      {footer && <div className="px-5 py-4 border-t border-gray-100">{footer}</div>}
    </div>
  );
};