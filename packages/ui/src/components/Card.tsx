import React from 'react';
import { cn } from '../lib/utils';

interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
  className?: string;
}

export function Card({ children, className, ...props }: CardProps) {
  return (
    <div
      className={cn(
        'group relative overflow-hidden rounded-2xl bg-white p-6 shadow-xl shadow-black/5 transition-all duration-500 hover:shadow-2xl hover:shadow-black/10 dark:bg-slate-900/80 dark:shadow-2xl dark:shadow-black/20 dark:backdrop-blur-sm',
        'border border-slate-200/50 hover:border-slate-300/70 dark:border-slate-700/50 dark:hover:border-slate-600/70',
        className
      )}
      {...props}
    >
      {children}
    </div>
  );
}

interface CardHeaderProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
}

export function CardHeader({ children, ...props }: CardHeaderProps) {
  return (
    <div className="mb-4 space-y-1" {...props}>
      {children}
    </div>
  );
}

interface CardTitleProps extends React.HTMLAttributes<HTMLHeadingElement> {
  children: React.ReactNode;
}

export function CardTitle({ children, className, ...props }: CardTitleProps) {
  return (
    <h3
      className={cn(
        'text-lg font-bold tracking-tight text-slate-900 group-hover:text-teal-600 dark:text-white dark:group-hover:text-teal-400',
        className
      )}
      {...props}
    >
      {children}
    </h3>
  );
}

interface CardDescriptionProps extends React.HTMLAttributes<HTMLParagraphElement> {
  children: React.ReactNode;
}

export function CardDescription({ children, className, ...props }: CardDescriptionProps) {
  return (
    <p
      className={cn('text-sm text-slate-500 dark:text-slate-400', className)}
      {...props}
    >
      {children}
    </p>
  );
}

interface CardContentProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
}

export function CardContent({ children, ...props }: CardContentProps) {
  return <div className="space-y-3" {...props}>{children}</div>;
}

interface CardFooterProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
}

export function CardFooter({ children, ...props }: CardFooterProps) {
  return (
    <div className="flex items-center" {...props}>
      {children}
    </div>
  );
}
