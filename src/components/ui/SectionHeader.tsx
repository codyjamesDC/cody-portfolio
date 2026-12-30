import type { ReactNode } from 'react';

interface SectionHeaderProps {
  label: string;
  title: string;
  /** Final part of the title, shown in the accent gradient. */
  highlight: string;
  className?: string;
  centered?: boolean;
  /** Optional intro copy below the title. */
  children?: ReactNode;
}

export function SectionHeader({ label, title, highlight, className = 'mb-14', centered = false, children }: SectionHeaderProps) {
  return (
    <div className={`reveal ${className} ${centered ? 'text-center' : ''}`}>
      <p className="section-label">{label}</p>
      <h2 className="text-3xl sm:text-4xl font-bold" style={{ color: 'var(--color-text)' }}>
        {title}{' '}
        <span className="gradient-text">{highlight}</span>
      </h2>
      {children}
    </div>
  );
}
