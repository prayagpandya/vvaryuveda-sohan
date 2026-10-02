import React from 'react';
import { ChevronDownIcon } from 'lucide-react';

type FieldProps = {
  id: string;
  label: string;
  value: string;
  onChange: (value: string) => void;
  as?: 'input' | 'select' | 'textarea' | 'radio';
  type?: string;
  options?: string[];
  required?: boolean;
  error?: string;
  placeholder?: string;
  autoComplete?: string;
  inputMode?: 'text' | 'tel' | 'email' | 'numeric';
  rows?: number;
  className?: string;
};

const control =
'w-full rounded-md border bg-white/70 px-4 py-3.5 text-[15px] text-charcoal placeholder:text-charcoal/40 transition-[border-color,box-shadow] duration-150 focus:outline-none focus:ring-2 focus:ring-forest/20';

export function Field({
  id,
  label,
  value,
  onChange,
  as = 'input',
  type = 'text',
  options = [],
  required,
  error,
  placeholder,
  autoComplete,
  inputMode,
  rows = 5,
  className = ''
}: FieldProps) {
  const errorId = `${id}-error`;
  const border = error ? 'border-red-700 focus:border-red-700' : 'border-charcoal/15 focus:border-forest';
  const describedBy = error ? errorId : undefined;

  const labelEl =
  <span className="mb-2 block text-[13px] font-semibold text-charcoal/85">
      {label}
      {required &&
    <span className="text-gold-deep" aria-hidden="true">
          {' '}*
        </span>
    }
    </span>;


  if (as === 'radio') {
    return (
      <fieldset className={className} aria-describedby={describedBy}>
        <legend className="mb-2 block text-[13px] font-semibold text-charcoal/85">
          {label}
          {required && <span className="text-gold-deep" aria-hidden="true"> *</span>}
        </legend>
        <div className="grid grid-cols-2 gap-3">
          {options.map((opt) => {
            const checked = value === opt;
            return (
              <label
                key={opt}
                className={`flex min-h-[52px] cursor-pointer items-center justify-center rounded-md border px-3 text-center text-[14px] font-medium transition-colors duration-150 ${
                checked ? 'border-forest bg-forest text-ivory' : `${error ? 'border-red-700' : 'border-charcoal/15'} bg-white/70 text-charcoal hover:border-forest/50`} has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-gold`
                }>
                
                <input
                  type="radio"
                  name={id}
                  value={opt}
                  checked={checked}
                  onChange={() => onChange(opt)}
                  className="sr-only"
                  aria-invalid={!!error} />
                
                {opt}
              </label>);

          })}
        </div>
        {error &&
        <p id={errorId} className="mt-2 text-[13px] text-red-800">
            {error}
          </p>
        }
      </fieldset>);

  }

  return (
    <label htmlFor={id} className={`block ${className}`}>
      {labelEl}
      {as === 'select' ?
      <span className="relative block">
          <select
          id={id}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          aria-invalid={!!error}
          aria-describedby={describedBy}
          aria-required={required}
          className={`${control} ${border} appearance-none pr-10 ${value ? '' : 'text-charcoal/45'}`}>
          
            <option value="">{placeholder ?? 'Select an option'}</option>
            {options.map((opt) =>
          <option key={opt} value={opt} className="text-charcoal">
                {opt}
              </option>
          )}
          </select>
          <ChevronDownIcon className="pointer-events-none absolute right-4 top-1/2 h-4 w-4 -translate-y-1/2 text-charcoal/50" aria-hidden="true" />
        </span> :
      as === 'textarea' ?
      <textarea
        id={id}
        value={value}
        rows={rows}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        aria-invalid={!!error}
        aria-describedby={describedBy}
        aria-required={required}
        className={`${control} ${border} resize-y`} /> :


      <input
        id={id}
        type={type}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        autoComplete={autoComplete}
        inputMode={inputMode}
        aria-invalid={!!error}
        aria-describedby={describedBy}
        aria-required={required}
        className={`${control} ${border}`} />

      }
      {error &&
      <span id={errorId} className="mt-2 block text-[13px] text-red-800">
          {error}
        </span>
      }
    </label>);

}