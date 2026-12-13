interface FormFieldProps {
  id: string;
  label: string;
  value: string;
  onChange: (value: string) => void;
  onInvalid?: () => void;
  error?: string;
  multiline?: boolean;
  type?: 'text' | 'datetime-local';
  required?: boolean;
  maxLength?: number;
  placeholder?: string;
  rows?: number;
}

function FormField({ id, label, value, onChange, onInvalid, error, multiline = false,
  type = 'text', required, maxLength, placeholder, rows }: FormFieldProps) {
  return <div className="mt-5">
    <label htmlFor={id} className="block text-cyan-300 text-sm font-semibold mb-2">{label}</label>
    {multiline
      ? <textarea id={id} name={id} className="form-input" value={value} rows={rows}
          required={required} maxLength={maxLength} placeholder={placeholder}
          aria-invalid={error ? true : false} aria-describedby={error ? `${id}-error` : undefined}
          onChange={event => onChange(event.target.value)}/>
      : <input id={id} name={id} className="form-input" type={type} value={value}
          required={required} maxLength={maxLength} placeholder={placeholder}
          aria-invalid={error ? true : false} aria-describedby={error ? `${id}-error` : undefined}
          onInvalid={onInvalid} onChange={event => onChange(event.target.value)}/>}
    {error && <p id={`${id}-error`} className="text-red-300 text-sm mt-2">{error}</p>}
  </div>;
}
export default FormField;
