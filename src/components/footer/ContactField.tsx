import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';

type ContactFieldProps = {
  label: string;
  name: string;
  value: string;
  onChange: (value: string) => void;
  autoComplete?: string;
  type?: 'text' | 'email';
  multiline?: boolean;
  error?: boolean;
  /** Validation message; pass '' while there is none. Omit for a field that never shows one. */
  helperText?: string;
};

/** One labelled, required field of the contact form (shadcn/ui Label + Input or Textarea). */
function ContactField({
  label,
  name,
  value,
  onChange,
  autoComplete,
  type = 'text',
  multiline = false,
  error = false,
  helperText,
}: ContactFieldProps) {
  const id = `contact-${name}`;
  const helperId = `${id}-helper`;
  const controlProps = {
    id,
    name,
    autoComplete,
    required: true,
    value,
    'aria-invalid': error,
    'aria-describedby': helperText === undefined ? undefined : helperId,
  };

  return (
    <div className="grid gap-2">
      <Label htmlFor={id} className="gap-1">
        {label}
        <span aria-hidden="true">*</span>
      </Label>
      {multiline ? (
        <Textarea
          {...controlProps}
          className="min-h-24"
          onChange={(e) => onChange(e.target.value)}
        />
      ) : (
        <Input {...controlProps} type={type} onChange={(e) => onChange(e.target.value)} />
      )}
      {helperText !== undefined && (
        <p id={helperId} className="text-destructive m-0 text-sm empty:hidden">
          {helperText}
        </p>
      )}
    </div>
  );
}

export default ContactField;
