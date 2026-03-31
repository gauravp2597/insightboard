import React from 'react';
import { AlertTriangle, X } from 'lucide-react';

export default function AlertBanner() {
  return (
    <div className="flex items-start gap-3 px-4 py-3 bg-red-50 border border-red-200 rounded-xl">
      <AlertTriangle size={16} className="text-red-600 flex-shrink-0 mt-0.5" />
      <div className="flex-1">
        <p className="text-sm font-semibold text-red-800">Churn rate alert — action required</p>
        <p className="text-xs text-red-600 mt-0.5">
          7-day churn rate reached 3.8%, exceeding your 3.0% threshold. 47 users churned this week.
          <a href="#" className="underline ml-1 font-medium">View affected accounts →</a>
        </p>
      </div>
      <button className="text-red-400 hover:text-red-600 transition-colors" aria-label="Dismiss alert">
        <X size={14} />
      </button>
    </div>
  );
}
