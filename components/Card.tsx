import { ReactNode } from 'react';

interface CardProps {
  children: ReactNode;
  className?: string;
  hover?: boolean;
}

export default function Card({ children, className = '', hover = false }: CardProps) {
  return (
    <div className={`bg-white rounded-xl shadow-md border border-gray-100 ${hover ? 'hover:shadow-xl transition-shadow' : ''} ${className}`}>
      {children}
    </div>
  );
}