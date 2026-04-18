import React from 'react';

export type InputType = 'text' | 'email' | 'password' | 'textarea';

export interface InputProps {
  label: string;
  id: string;
  type?: InputType;
  error?: string;
  required?: boolean;
  placeholder?: string;
  value?: string;
  onChange?: (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => void;
  className?: string;
}

export const Input: React.FC<InputProps> = ({
  label,
  id,
  type = 'text',
  error,
  required = false,
  placeholder,
  value,
  onChange,
  className = '',
}) => {
  const baseClass =
    'block w-full rounded-lg border transition-all duration-200 focus:ring-2 focus:ring-offset-2 focus:ring-accent focus:border-accent-alt disabled:opacity-60 disabled:cursor-not-allowed';

  const inputClass = [
    baseClass,
    error
      ? 'border-red-300 focus:ring-red-500 focus:border-red-500'
      : 'border-gray-300 focus:border-accent-alt',
    className,
  ].join(' ');

  const commonProps = {
    id,
    name: id,
    placeholder,
    value,
    onChange,
    required,
    className: inputClass,
  };

  return (
    <div className="flex flex-col gap-1.5">
      <label htmlFor={id} className="text-text text-sm font-medium">
        {label} {required && <span className="text-red-500">*</span>}
      </label>
      {type === 'textarea' ? (
        <textarea {...commonProps} rows={4} />
      ) : (
        <input {...commonProps} type={type} />
      )}
      {error && <p className="text-red-500 text-xs mt-1">{error}</p>}
    </div>
  );
};