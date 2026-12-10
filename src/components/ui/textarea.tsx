import * as React from 'react';

import { cn } from '@/lib/utils';

function Textarea({ className, ...props }: React.ComponentProps<'textarea'>) {
  return (
    <textarea
      data-slot="textarea"
      className={cn(
        'border-input placeholder:text-muted-foreground focus-visible:border-ring focus-visible:ring-ring/50 aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 aria-invalid:border-destructive flex field-sizing-content min-h-16 w-full rounded-md border bg-transparent px-3 py-2 text-base shadow-xs transition-[color,box-shadow] outline-none focus-visible:ring-[3px] disabled:cursor-not-allowed disabled:opacity-50 md:text-sm',
        // Chrome paints autofilled fields blue with an !important rule that newer versions don't
        // let :autofill target. A ~115-day delay on background-color transitions keeps that colour
        // from ever showing, so the dark tint lives in an inset shadow instead of the background.
        'transition-[color,box-shadow,background-color] [transition-delay:0s,0s,9999999s] dark:shadow-[inset_0_0_0_1000px_color-mix(in_oklab,var(--input)_30%,transparent)]',
        className,
      )}
      {...props}
    />
  );
}

export { Textarea };
