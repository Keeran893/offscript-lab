
import type { HTMLAttributes, ReactNode } from 'react';

interface CardProps extends HTMLAttributes<HTMLDivElement> {
  title?: string;
  description?: string;
  image?: string;
  imageAlt?: string;
  footer?: ReactNode;
  children?: ReactNode;
  padding?: 'sm' | 'md' | 'lg';
  shadow?: 'none' | 'sm' | 'md' | 'lg';
  rounded?: 'md' | 'lg' | 'xl' | '2xl';
}

const paddingStyles = {
  sm: 'p-3',
  md: 'p-5',
  lg: 'p-8',
};

const shadowStyles = {
  none: 'shadow-none',
  sm: 'shadow-sm',
  md: 'shadow-md',
  lg: 'shadow-lg',
};

const roundedStyles = {
  md: 'rounded-md',
  lg: 'rounded-lg',
  xl: 'rounded-xl',
  '2xl': 'rounded-2xl',
};

export default function Card({
  title,
  description,
  image,
  imageAlt = '',
  footer,
  children,
  padding = 'md',
  shadow = 'md',
  rounded = 'xl',
  className = '',
  ...props
}: CardProps) {
  return (
    <div
      className={`
        bg-white border border-gray-100
        overflow-hidden
        ${shadowStyles[shadow]}
        ${roundedStyles[rounded]}
        ${className}
      `}
      {...props}
    >
      {image && (
        <img
          src={image}
          alt={imageAlt}
          className="w-full h-48 object-cover"
        />
      )}

      <div className={paddingStyles[padding]}>

        {title && (
          <h3 className="text-lg font-semibold text-gray-900">
            {title}
          </h3>
        )}

        {description && (
          <p className="text-sm text-gray-500 mt-2">
            {description}
          </p>
        )}

        {children}

        {footer && (
          <div className="mt-5 pt-4 border-t border-gray-100">
            {footer}
          </div>
        )}

      </div>
    </div>
  );
}
