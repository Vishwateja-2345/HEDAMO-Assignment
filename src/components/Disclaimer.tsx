import { Info } from 'lucide-react';

export function Disclaimer() {
  return (
    <div className="bg-slate-50 border border-slate-200 rounded-lg p-4 flex gap-3">
      <Info className="w-5 h-5 text-slate-500 flex-shrink-0 mt-0.5" />
      <div>
        <p className="text-sm text-slate-700 leading-relaxed">
          This page presents producer-declared information; it is not
          certification or verification. All information is provided by the
          producer and has not been independently validated.
        </p>
      </div>
    </div>
  );
}
