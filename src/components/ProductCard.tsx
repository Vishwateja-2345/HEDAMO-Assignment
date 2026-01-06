import { StatusBadge } from './StatusBadge';
import { ChevronRight } from 'lucide-react';

interface ProductCardProps {
  product: {
    id: string;
    name: string;
    category: string;
    status: string;
    last_updated: string;
    producer_name: string;
  };
  onClick: () => void;
}

export function ProductCard({ product, onClick }: ProductCardProps) {
  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return new Intl.DateTimeFormat('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
    }).format(date);
  };

  return (
    <button
      onClick={onClick}
      aria-label={`Open ${product.name} details`}
      className="w-full bg-white border border-slate-100 rounded-lg p-6 text-left hover:border-slate-200 hover:shadow-sm transition-all duration-200 transform-gpu group focus:outline-none focus-visible:ring-2 focus-visible:ring-slate-200 focus-visible:ring-offset-1"
    >
      <div className="flex items-start justify-between">
        <div className="flex-1 min-w-0 pr-4">
          <div className="flex items-start gap-3 mb-2">
            <h3 className="text-base font-semibold text-slate-800 group-hover:text-slate-900 transition-colors">
              {product.name}
            </h3>
          </div>
          <div className="space-y-1.5">
            <p className="text-sm text-slate-600">{product.category}</p>
            <p className="text-sm text-slate-600">
              Declared by <span className="font-medium text-slate-700">{product.producer_name}</span>
            </p>
            <p className="text-xs text-slate-400">
              Last updated {formatDate(product.last_updated)}
            </p>
          </div>
        </div>
        <div className="flex items-center gap-3">
          <StatusBadge status={product.status} size="sm" />
          <ChevronRight className="w-4 h-4 text-slate-400 group-hover:text-slate-500 transition-colors" />
        </div>
      </div>
    </button>
  );
}
