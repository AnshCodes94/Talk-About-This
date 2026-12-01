'use client';

import { Switch as RadixSwitch, SwitchProps as RadixSwitchProps } from '@radix-ui/react-switch';
import { clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';
import { forwardRef } from 'react';

const Switch = forwardRef<HTMLButtonElement, RadixSwitchProps>(
  ({ className, ...props }, ref) => (
    <RadixSwitch
      ref={ref}
      className={clsx(
        'peer inline-flex h-6 w-11 shrink-0 cursor-pointer items-center rounded-full border-2 border-transparent transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background disabled:cursor-not-allowed disabled:opacity-50 data-[state=checked]:bg-primary data-[state=unchecked]:bg-input',
        className
      )}
      {...props}
    >
      <span className={clsx('pointer-events-none block h-5 w-5 rounded-full bg-background shadow-lg ring-0 transition-transform data-[state=checked]:translate-x-5 data-[state=unchecked]:translate-x-0')} />
    </RadixSwitch>
  )
);
Switch.displayName = 'Switch';
export { Switch };