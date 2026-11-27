import { ChevronRight, Home } from 'lucide-react';
import { NavigateFunction } from '../types';

export interface BreadcrumbItem {
  label: string;
  path?: string;
}

interface BreadcrumbsProps {
  items: BreadcrumbItem[];
  onNavigate: NavigateFunction;
  inHero?: boolean;
}

export function Breadcrumbs({ items, onNavigate, inHero = false }: BreadcrumbsProps) {
  if (inHero) {
    return (
      <nav className="hero-breadcrumbs" aria-label="Breadcrumb navigation">
        <button
          className="breadcrumb-item breadcrumb-home"
          onClick={() => onNavigate('/')}
          aria-label="Home"
        >
          <Home size={13} />
          <span>Home</span>
        </button>
        {items.map((item, index) => {
          const isLast = index === items.length - 1;
          return (
            <span key={item.label} className="breadcrumb-wrapper">
              <ChevronRight size={13} className="breadcrumb-separator" />
              {isLast || !item.path ? (
                <span className="breadcrumb-item active" aria-current="page">
                  {item.label}
                </span>
              ) : (
                <button
                  className="breadcrumb-item"
                  onClick={() => item.path && onNavigate(item.path)}
                >
                  {item.label}
                </button>
              )}
            </span>
          );
        })}
      </nav>
    );
  }

  return (
    <nav className="breadcrumbs" aria-label="Breadcrumb navigation">
      <div className="container breadcrumbs-inner">
        <button
          className="breadcrumb-item breadcrumb-home"
          onClick={() => onNavigate('/')}
          aria-label="Home"
        >
          <Home size={14} />
          <span>Home</span>
        </button>
        {items.map((item, index) => {
          const isLast = index === items.length - 1;
          return (
            <span key={item.label} className="breadcrumb-wrapper">
              <ChevronRight size={13} className="breadcrumb-separator" />
              {isLast || !item.path ? (
                <span className="breadcrumb-item active" aria-current="page">
                  {item.label}
                </span>
              ) : (
                <button
                  className="breadcrumb-item"
                  onClick={() => item.path && onNavigate(item.path)}
                >
                  {item.label}
                </button>
              )}
            </span>
          );
        })}
      </div>
    </nav>
  );
}
