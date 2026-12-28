
import type { TextareaHTMLAttributes } from 'react';

interface TextareaProps extends TextareaHTMLAttributes<HTMLTextAreaElement> {
  label?: string;
  error?: string;
  helperText?: string;
  fullWidth?: boolean;
}

export default function Textarea({
  label,
  error,
  helperText,
  fullWidth = true,
  className = '',
  id,
  ...props
}: TextareaProps) {
  const textareaId = id || props.name;

  return (
    <div className={fullWidth ? 'w-full' : ''}>

      {label && (
        <label
          htmlFor={textareaId}
          className="block text-sm font-medium text-gray-700 mb-2"
        >
          {label}
        </label>
      )}

      <textarea
        id={textareaId}
        className={`
          w-full rounded-lg border px-4 py-3
          text-gray-900 placeholder-gray-400
          outline-none transition resize-y
          focus:ring-2
          ${
            error
              ? 'border-red-500 focus:ring-red-200'
              : 'border-gray-300 focus:border-brand-500 focus:ring-brand-100'
          }
          disabled:bg-gray-100 disabled:cursor-not-allowed
          ${className}
        `}
        aria-invalid={!!error}
        {...props}
      />

      {error && (
        <p className="mt-1 text-sm text-red-600">
          {error}
        </p>
      )}

      {!error && helperText && (
        <p className="mt-1 text-sm text-gray-500">
          {helperText}
        </p>
      )}

    </div>
  );
}
