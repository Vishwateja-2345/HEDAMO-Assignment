import { useState } from 'react';
import { ProductList } from './components/ProductList';
import { ProductDetail } from './components/ProductDetail';
import { FileText } from 'lucide-react';

function App() {
  const [selectedProductId, setSelectedProductId] = useState<string | null>(null);

  return (
    <div className="min-h-screen bg-slate-50">
      <header className="bg-white border-b border-slate-200">
        <div className="max-w-6xl mx-auto px-6 py-6">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-slate-800 rounded-lg flex items-center justify-center">
              <FileText className="w-6 h-6 text-white" />
            </div>
            <div>
              <h1 className="text-xl font-semibold text-slate-800">Hedamo</h1>
              <p className="text-sm text-slate-500">
                Product Disclosure Platform
              </p>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-6 py-8">
        {selectedProductId ? (
          <ProductDetail
            productId={selectedProductId}
            onBack={() => setSelectedProductId(null)}
          />
        ) : (
          <div className="space-y-6">
            <div>
              <h2 className="text-2xl font-semibold text-slate-800 mb-2">
                Product Disclosures
              </h2>
              <p className="text-slate-600">
                Browse producer-declared product information
              </p>
            </div>
            <ProductList onSelectProduct={setSelectedProductId} />
          </div>
        )}
      </main>

      <footer className="border-t border-slate-200 mt-16">
        <div className="max-w-6xl mx-auto px-6 py-8">
          <p className="text-sm text-slate-500 text-center">
            Hedamo is a disclosure platform. Information presented has been
            declared by producers and is not independently verified or certified.
          </p>
        </div>
      </footer>
    </div>
  );
}

export default App;
