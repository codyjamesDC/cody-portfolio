import type { ReactNode } from 'react';

interface BadgeProps {
  /** Size, shape and typography; the colours and hover state are shared. */
  className: string;
  children: ReactNode;
}

export function Badge({ className, children }: BadgeProps) {
  return <span className={`badge ${className}`}>{children}</span>;
}
