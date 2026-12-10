import * as React from 'react';

import { cn } from '@/lib/utils';

function Textarea({ className, ...props }: React.ComponentProps<'textarea'>) {
  return (
    <textarea
      data-slot="textarea"
      className={cn(
        'border-input placeholder:text-muted-foreground focus-visible:border-ring focus-visible:ring-ring/50 aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 aria-invalid:border-destructive dark:bg-input/30 flex field-sizing-content min-h-16 w-full rounded-md border bg-transparent px-3 py-2 text-base shadow-xs transition-[color,box-shadow] outline-none focus-visible:ring-[3px] disabled:cursor-not-allowed disabled:opacity-50 md:text-sm',
        // Chrome paints autofilled fields with its own colours; keep ours.
        'autofill:shadow-[inset_0_0_0_1000px_var(--background)] dark:autofill:shadow-[inset_0_0_0_1000px_color-mix(in_oklab,var(--input)_30%,var(--background))] autofill:[-webkit-text-fill-color:var(--foreground)]',
        className,
      )}
      {...props}
    />
  );
}

export { Textarea };
