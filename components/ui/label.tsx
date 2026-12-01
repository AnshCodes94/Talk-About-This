'use client';

import { Label as RadixLabel, LabelProps as RadixLabelProps } from '@radix-ui/react-label';
import { clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';
import { forwardRef, type HTMLAttributes } from 'react';

const Label = forwardRef<HTMLLabelElement, RadixLabelProps & HTMLAttributes<HTMLLabelElement>>(
  ({ className, ...props }, ref) => (
    <RadixLabel
      ref={ref}
      className={clsx('text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70', className)}
      {...props}
    />
  )
);
Label.displayName = 'Label';
export { Label };