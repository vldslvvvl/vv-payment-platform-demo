const baseInputClass =
  'w-full rounded border border-gray-600 bg-gray-700 px-3 py-2 text-sm text-gray-200 placeholder-gray-500 focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary'

/**
 * @param {{
 *   label?: string,
 *   type?: string,
 *   value: string,
 *   onChange: (e: import('react').ChangeEvent<HTMLInputElement>) => void,
 *   placeholder?: string,
 *   step?: string | number,
 *   min?: string | number,
 *   disabled?: boolean,
 *   className?: string,
 *   'aria-label'?: string,
 *   id?: string,
 * }} props
 */
export default function Input({
  label,
  type = 'text',
  value,
  onChange,
  placeholder,
  step,
  min,
  disabled = false,
  className = '',
  'aria-label': ariaLabel,
  id,
  ...rest
}) {
  const inputId = id ?? (label ? `input-${label.replace(/\s/g, '-')}` : undefined)
  const inputEl = (
    <input
      type={type}
      id={inputId}
      value={value}
      onChange={onChange}
      placeholder={placeholder}
      step={step}
      min={min}
      disabled={disabled}
      aria-label={ariaLabel ?? label}
      className={`${baseInputClass} ${className}`.trim()}
      {...rest}
    />
  )

  if (label) {
    return (
      <div>
        <label htmlFor={inputId} className="block text-sm font-medium text-gray-300 mb-1">
          {label}
        </label>
        {inputEl}
      </div>
    )
  }

  return inputEl
}
