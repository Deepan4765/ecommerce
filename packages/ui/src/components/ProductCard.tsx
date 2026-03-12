import React from 'react';
import { Link } from 'react-router-dom';
import { cn } from '../lib/utils';
import { StarIcon, TagIcon, ArrowPathIcon } from '@heroicons/react/24/outline';
import type { Product, ProductImage } from '@shopflow/types';

interface ProductCardProps {
  product: Pick<Product, 'id' | 'slug' | 'title' | 'price' | 'salePrice' | 'ratingAvg' | 'ratingCount' | 'isNew' | 'isFeatured' | 'images'>;
  className?: string;
  layout?: 'grid' | 'list';
  className?: string;
}

export function ProductCard({ product, className, layout = 'grid' }: ProductCardProps) {
  const image = product.images?.[0] as ProductImage | undefined;
  const discount = product.salePrice 
    ? Math.round(((product.price - product.salePrice) / product.price) * 100) 
    : 0;

  return (
    <div className={cn('group relative', className)}>
      {/* Image Container */}
      <Link to={`/product/${product.slug}`} className="block overflow-hidden rounded-2xl bg-slate-50/50 shadow-sm transition-all duration-500 hover:shadow-xl hover:shadow-teal-500/10 dark:bg-slate-900/50 dark:shadow-teal-500/20">
        <div className="relative aspect-square overflow-hidden bg-gradient-to-br from-slate-50 to-slate-100 p-6 transition-all duration-500 group-hover:scale-105 dark:from-slate-900/30 dark:to-slate-800">
          <img
            src={image?.url || '/placeholder-image.jpg'}
            alt={product.title}
            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
          />
          
          {/* Badges */}
          <div className="absolute top-3 right-3 space-y-1">
            {product.isNew && (
              <Badge variant="success" size="sm">
                <ArrowPathIcon className="h-2.5 w-2.5" />
                New
              </Badge>
            )}
            {product.isFeatured && (
              <Badge variant="outline" size="sm">
                Featured
              </Badge>
            )}
            {discount > 0 && (
              <Badge variant="warning" size="sm">
                -{discount}%
              </Badge>
            )}
        </div>
      </Link>

      {/* Content */}
      <div className="mt-4 space-y-2 px-1">
        <Link
          to={`/product/${product.slug}`}
          className="block text-base font-semibold text-slate-900 hover:text-teal-600 line-clamp-1 dark:text-white dark:hover:text-teal-400 group-hover:text-teal-600"
        >
          {product.title}
        </Link>
        
        <Rating value={product.ratingAvg} count={product.ratingCount} />
        
        <div className="flex items-center justify-between">
          {product.salePrice ? (
            <div className="space-x-2">
              <span className="text-lg font-bold text-slate-900 dark:text-white">
                ₹{product.salePrice.toFixed(0)}
              </span>
              <span className="text-sm text-slate-500 line-through">
                ₹{product.price.toFixed(0)}
              </span>
            </div>
          ) : (
            <span className="text-lg font-bold text-slate-900 dark:text-white">
              ₹{product.price.toFixed(0)}
            </span>
          )}
          <div className="flex -space-x-2">
            <div className="h-8 w-8 rounded-full bg-teal-100 p-1 ring-4 ring-white dark:bg-teal-900/50 dark:ring-slate-900">
              <button className="h-full w-full rounded-full bg-teal-600 text-white transition-all duration-200 hover:bg-teal-700 hover:scale-110 hover:shadow-md active:scale-95">
                +
              </button>
            </div>
            <div className="h-8 w-8 animate-ping rounded-full bg-teal-500 ring-2 ring-teal-500/50" />
          </div>
        </div>
      </div>
    </div>
  );
}

// Rating Component
interface RatingProps {
  value: number;
  count: number;
}

function Rating({ value, count }: RatingProps) {
  return (
    <div className="flex items-center gap-1">
      {Array.from({ length: 5 }, (_, i) => (
        <StarIcon
          key={i}
          className={cn(
            'h-4 w-4',
            i < Math.floor(value) ? 'fill-amber-400 text-amber-400' : 'fill-slate-200 text-slate-400 dark:fill-slate-700 dark:text-slate-500'
          )}
        />
      ))}
      {value > 0 && (
        <span className="ml-1 text-sm text-slate-500 dark:text-slate-400">
          {value.toFixed(1)} ({count})
        </span>
      )}
    </div>
  );
}

// Badge Component
interface BadgeProps {
  children: React.ReactNode;
  variant?: 'default' | 'success' | 'warning' | 'error' | 'outline';
  size?: 'sm' | 'md';
  className?: string;
}

export function Badge({
  children,
  variant = 'default',
  size = 'md',
  className,
}: BadgeProps) {
  const baseClasses = 'inline-flex items-center justify-center rounded-full font-medium shadow-sm';
  const sizeClasses = size === 'sm' ? 'px-2 py-0.5 text-xs' : 'px-3 py-1 text-sm';
  
  const variantClasses = {
    default: 'bg-slate-100 text-slate-800 dark:bg-slate-800 dark:text-slate-200',
    success: 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400',
    warning: 'bg-amber-100 text-amber-800 dark:bg-amber-900/30 dark:text-amber-400',
    error: 'bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-400',
    outline: 'border-2 border-slate-300 bg-white/80 text-slate-700 backdrop-blur-sm dark:border-slate-600 dark:bg-slate-900/80 dark:text-slate-300',
  };

  return (
    <span className={cn(baseClasses, sizeClasses, variantClasses[variant], className)}>
      {children}
    </span>
  );
}
