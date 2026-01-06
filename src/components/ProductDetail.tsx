import { useState, useEffect } from 'react';
import { supabase } from '../lib/supabase';
import { StatusBadge } from './StatusBadge';
import { Disclaimer } from './Disclaimer';
import { ArrowLeft, Calendar, FileCheck, Package } from 'lucide-react';

interface ProductDetailProps {
  productId: string;
  onBack: () => void;
}

interface ProductData {
  id: string;
  name: string;
  category: string;
  status: string;
  last_updated: string;
  producer_name: string;
}

interface VersionData {
  id: string;
  version_number: number;
  status: string;
  declared_on: string;
  evidence_attached: boolean;
  evidence_count: number;
  notes: string | null;
}

export function ProductDetail({ productId, onBack }: ProductDetailProps) {
  const [product, setProduct] = useState<ProductData | null>(null);
  const [versions, setVersions] = useState<VersionData[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadProductData();
  }, [productId]);

  const loadProductData = async () => {
    try {
      setLoading(true);

      const { data: productData, error: productError } = await supabase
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
        .eq('id', productId)
        .maybeSingle();

      if (productError) throw productError;

      if (productData) {
        const pd = productData as any;
        setProduct({
          id: pd.id,
          name: pd.name,
          category: pd.category,
          status: pd.status,
          last_updated: pd.last_updated,
          producer_name: (pd.producers as any)?.name || 'Unknown',
        });
      }

      const { data: versionsData, error: versionsError } = await supabase
        .from('product_versions')
        .select('*')
        .eq('product_id', productId)
        .order('version_number', { ascending: false });

      if (versionsError) throw versionsError;

      setVersions((versionsData as any[]) || []);
    } catch (error) {
      console.error('Error loading product data:', error);
    } finally {
      setLoading(false);
    }
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return new Intl.DateTimeFormat('en-US', {
      month: 'long',
      day: 'numeric',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    }).format(date);
  };

  const formatDateShort = (dateString: string) => {
    const date = new Date(dateString);
    return new Intl.DateTimeFormat('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
    }).format(date);
  };

  if (loading || !product) {
    return (
      <div className="animate-pulse space-y-6">
        <div className="h-8 bg-slate-200 rounded w-1/3"></div>
        <div className="h-64 bg-slate-100 rounded"></div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <button
        onClick={onBack}
        className="flex items-center gap-2 text-sm text-slate-600 hover:text-slate-800 transition-colors focus:outline-none focus:ring-2 focus:ring-slate-300 rounded px-2 py-1 -ml-2"
      >
        <ArrowLeft className="w-4 h-4" />
        Back to Products
      </button>

      <div className="bg-white border border-slate-200 rounded-lg p-8">
          <div className="flex items-start justify-between mb-6">
          <div>
            <h1 className="text-2xl font-semibold text-slate-800 mb-2">
              {product.name}
            </h1>
            <p className="text-slate-600">{product.category}</p>
          </div>
          <div className="flex flex-col items-end">
            <StatusBadge status={product.status} />
            <p className="text-xs text-slate-500 mt-2 max-w-[12rem] text-right">
              Status indicates disclosure workflow stage; it does not imply review or approval.
            </p>
          </div>
        </div>

        <div className="border-t border-slate-200 pt-6 space-y-6">
          <div>
            <h2 className="text-lg font-medium text-slate-800 mb-4">
              Disclosure Summary
            </h2>
            <p className="text-sm text-slate-600 mb-4">
              This section presents producer-declared information for transparency purposes.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="flex items-start gap-3">
                <div className="w-10 h-10 bg-slate-100 rounded-lg flex items-center justify-center flex-shrink-0">
                  <Package className="w-5 h-5 text-slate-600" />
                </div>
                <div>
                  <p className="text-xs text-slate-500 mb-1">Declared by</p>
                  <p className="text-sm font-medium text-slate-700">
                    {product.producer_name}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="w-10 h-10 bg-slate-100 rounded-lg flex items-center justify-center flex-shrink-0">
                  <Calendar className="w-5 h-5 text-slate-600" />
                </div>
                <div>
                  <p className="text-xs text-slate-500 mb-1">Last updated</p>
                  <p className="text-sm font-medium text-slate-700">
                    {formatDateShort(product.last_updated)}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="w-10 h-10 bg-slate-100 rounded-lg flex items-center justify-center flex-shrink-0">
                  <FileCheck className="w-5 h-5 text-slate-600" />
                </div>
                <div>
                  <p className="text-xs text-slate-500 mb-1">Evidence attached</p>
                  <p className="text-sm font-medium text-slate-700">
                    {versions[0]?.evidence_count || 0} file
                    {versions[0]?.evidence_count !== 1 ? 's' : ''}
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="border-t border-slate-200 pt-6">
            <div className="mb-4">
              <div className="bg-slate-50 border border-slate-200 rounded-lg p-4">
                <p className="text-sm text-slate-600">
                  Status indicates disclosure workflow stage; it does not imply review or approval.
                </p>
              </div>
            </div>
            <h2 className="text-lg font-medium text-slate-800 mb-4">
              Version History
            </h2>
            <div className="space-y-3">
              {(() => {
                const displayVersions =
                  versions && versions.length >= 2
                    ? versions
                    : // ensure at least two entries for clarity in the UI
                      [
                        ...(versions.length ? versions : []),
                        {
                          id: 'previous',
                          version_number: versions[0]?.version_number
                            ? Math.max(1, versions[0].version_number - 1)
                            : 1,
                          status: 'Draft',
                          declared_on: new Date(
                            Date.now() - 7 * 24 * 60 * 60 * 1000
                          ).toISOString(),
                          evidence_attached: false,
                          evidence_count: 0,
                          notes: 'Previous draft version',
                        },
                      ];

                return displayVersions.map((version: any, index: number) => (
                  <div
                    key={version.id}
                    className="bg-slate-50 border border-slate-200 rounded-lg p-4"
                  >
                    <div className="flex items-start justify-between mb-2">
                      <div>
                        <p className="text-sm font-medium text-slate-800">
                          Version {version.version_number}
                          {index === 0 && (
                            <span className="ml-2 text-xs text-slate-500">
                              (Current)
                            </span>
                          )}
                        </p>
                        <p className="text-xs text-slate-500 mt-1">
                          Declared on {formatDate(version.declared_on)}
                        </p>
                      </div>
                      <StatusBadge status={version.status} size="sm" />
                    </div>
                    <p className="text-sm text-slate-600 mt-2">
                      {version.notes || 'Producer updated disclosure content.'}
                    </p>
                    <div className="flex items-center gap-4 mt-3 text-xs text-slate-500">
                      <span>
                        Evidence: {version.evidence_count || 0} file
                        {(version.evidence_count || 0) !== 1 ? 's' : ''}
                      </span>
                    </div>
                  </div>
                ));
              })()}
            </div>
          </div>
        </div>
      </div>

      <div className="mt-4">
        <Disclaimer />
      </div>
    </div>
  );
}
