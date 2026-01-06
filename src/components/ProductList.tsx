import { useState, useEffect } from 'react';
import { supabase } from '../lib/supabase';
import { SearchBar } from './SearchBar';
import { FilterControls } from './FilterControls';
import { ProductCard } from './ProductCard';
import { LoadingState } from './LoadingState';
import { EmptyState } from './EmptyState';

interface Product {
  id: string;
  name: string;
  category: string;
  status: string;
  last_updated: string;
  producer_name: string;
}

interface ProductListProps {
  onSelectProduct: (productId: string) => void;
}

export function ProductList({ onSelectProduct }: ProductListProps) {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('');
  const [statusFilter, setStatusFilter] = useState('');
  const [sortBy, setSortBy] = useState('name');
  const [categories, setCategories] = useState<string[]>([]);
  const [statuses, setStatuses] = useState<string[]>([]);

  useEffect(() => {
    loadProducts();
  }, []);

  const loadProducts = async () => {
    try {
      setLoading(true);
      const { data, error } = await supabase
        .from('products')
        .select(
          `
          id,
          name,
          category,
          status,
          last_updated,
          producers (
            name
          )
        `
        )
        .order('name');

      if (error) throw error;

      const rows = (data as any[]) || [];
      const formattedProducts = rows.map((p) => ({
        id: p.id,
        name: p.name,
        category: p.category,
        status: p.status,
        last_updated: p.last_updated,
        producer_name: (p.producers as any)?.name || 'Unknown',
      }));

      setProducts(formattedProducts);

      const uniqueCategories = Array.from(
        new Set(formattedProducts.map((p) => p.category))
      ).sort();
      setCategories(uniqueCategories);

      const uniqueStatuses = Array.from(
        new Set(formattedProducts.map((p) => p.status))
      ).sort();
      setStatuses(uniqueStatuses);
    } catch (error) {
      console.error('Error loading products:', error);
    } finally {
      setLoading(false);
    }
  };

  // Keep filters valid when product lists change
  useEffect(() => {
    if (categoryFilter && !categories.includes(categoryFilter)) {
      setCategoryFilter('');
    }
  }, [categories]);

  useEffect(() => {
    if (statusFilter && !statuses.includes(statusFilter)) {
      setStatusFilter('');
    }
  }, [statuses]);

  const filteredProducts = products
    .filter((p) =>
      p.name.toLowerCase().includes(searchQuery.toLowerCase())
    )
    .filter((p) => !categoryFilter || p.category === categoryFilter)
    .filter((p) => !statusFilter || p.status === statusFilter)
    .sort((a, b) => {
      switch (sortBy) {
        case 'name':
          return a.name.localeCompare(b.name);
        case 'name-desc':
          return b.name.localeCompare(a.name);
        case 'updated':
          return new Date(b.last_updated).getTime() - new Date(a.last_updated).getTime();
        case 'updated-asc':
          return new Date(a.last_updated).getTime() - new Date(b.last_updated).getTime();
        default:
          return 0;
      }
    });

  if (loading) {
    return <LoadingState />;
  }

  return (
    <div className="space-y-6">
      <div className="space-y-4">
        <SearchBar value={searchQuery} onChange={setSearchQuery} />
        <FilterControls
          categoryFilter={categoryFilter}
          statusFilter={statusFilter}
          sortBy={sortBy}
          onCategoryChange={setCategoryFilter}
          onStatusChange={setStatusFilter}
          onSortChange={setSortBy}
          categories={categories}
          statuses={statuses}
        />
      </div>

      {filteredProducts.length === 0 ? (
        <EmptyState
          title="No products found"
          description="No products match your current search and filter criteria. Try adjusting your filters or search terms."
        />
      ) : (
        <div className="space-y-3">
          {filteredProducts.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              onClick={() => onSelectProduct(product.id)}
            />
          ))}
        </div>
      )}
    </div>
  );
}
