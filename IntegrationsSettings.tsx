'use client';

import React, { useState } from 'react';
import { toast } from 'sonner';
import { Copy, RefreshCw, Eye, EyeOff, CheckCircle, XCircle } from 'lucide-react';

const integrations = [
  { id: 'int-slack', name: 'Slack', description: 'Post alerts and digests to Slack channels', status: 'connected', since: 'Jan 15, 2026' },
  { id: 'int-salesforce', name: 'Salesforce CRM', description: 'Sync order and user data with Salesforce', status: 'disconnected', since: null },
  { id: 'int-stripe', name: 'Stripe', description: 'Pull revenue and payment data automatically', status: 'connected', since: 'Feb 3, 2026' },
  { id: 'int-hubspot', name: 'HubSpot', description: 'Sync lead and conversion data', status: 'disconnected', since: null },
  { id: 'int-zapier', name: 'Zapier', description: 'Connect InsightBoard to 5,000+ apps via Zapier', status: 'connected', since: 'Mar 1, 2026' },
];

export default function IntegrationsSettings() {
  const [showKey, setShowKey] = useState(false);
  const [copying, setCopying] = useState(false);

  // Backend: GET /api/integrations/api-key
  const apiKey = 'ib_live_sk_8f2a4c9e1b7d3f6a0e5c2b8d4f1a7e3c';
  const maskedKey = 'ib_live_sk_' + '•'?.repeat(24);

  const handleCopy = () => {
    setCopying(true);
    navigator.clipboard?.writeText(apiKey)?.catch(() => {});
    toast?.success('API key copied to clipboard');
    setTimeout(() => setCopying(false), 1500);
  };

  const handleRegenerate = () => {
    toast?.success('New API key generated — update your integrations');
  };

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-base font-semibold text-slate-900">Integrations</h2>
        <p className="text-sm text-slate-500 mt-0.5">Connect InsightBoard to your existing tools</p>
      </div>
      {/* API Key */}
      <div className="card-section p-5">
        <h3 className="text-sm font-semibold text-slate-900 mb-1">API Key</h3>
        <p className="text-xs text-slate-500 mb-4">
          Use this key to authenticate InsightBoard API requests. Keep it secret — never expose it in client-side code.
        </p>
        <div className="flex items-center gap-2">
          <div className="flex-1 flex items-center gap-2 px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg font-mono text-xs text-slate-700">
            {showKey ? apiKey : maskedKey}
          </div>
          <button
            onClick={() => setShowKey(!showKey)}
            className="p-2 rounded-lg border border-slate-200 bg-white text-slate-500 hover:text-slate-800 hover:bg-slate-50 transition-colors"
            title={showKey ? 'Hide API key' : 'Show API key'}
          >
            {showKey ? <EyeOff size={15} /> : <Eye size={15} />}
          </button>
          <button
            onClick={handleCopy}
            className="p-2 rounded-lg border border-slate-200 bg-white text-slate-500 hover:text-slate-800 hover:bg-slate-50 transition-colors"
            title="Copy API key"
          >
            {copying ? <CheckCircle size={15} className="text-emerald-500" /> : <Copy size={15} />}
          </button>
          <button
            onClick={handleRegenerate}
            className="p-2 rounded-lg border border-slate-200 bg-white text-slate-500 hover:text-red-600 hover:bg-red-50 transition-colors"
            title="Regenerate API key — current key will stop working"
          >
            <RefreshCw size={15} />
          </button>
        </div>
        <p className="text-xs text-slate-400 mt-2">Last used: Mar 27, 2026 at 6:48 AM from 192.168.1.1</p>
      </div>
      {/* Integrations list */}
      <div className="card-section overflow-hidden">
        <div className="px-5 py-4 border-b border-slate-100">
          <h3 className="text-sm font-semibold text-slate-900">Connected Apps</h3>
        </div>
        <ul className="divide-y divide-slate-100">
          {integrations?.map((intg) => (
            <li key={intg?.id} className="flex items-center gap-4 px-5 py-4 hover:bg-slate-50 transition-colors">
              <div
                className="w-10 h-10 rounded-lg bg-slate-100 flex items-center justify-center text-lg font-bold text-slate-600 flex-shrink-0"
                aria-label={`${intg?.name} logo`}
              >
                {intg?.name?.charAt(0)}
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-slate-900">{intg?.name}</p>
                <p className="text-xs text-slate-500 truncate">{intg?.description}</p>
                {intg?.since && (
                  <p className="text-xs text-slate-400 mt-0.5">Connected since {intg?.since}</p>
                )}
              </div>
              <div className="flex items-center gap-3">
                {intg?.status === 'connected' ? (
                  <span className="flex items-center gap-1.5 text-xs font-medium text-emerald-600">
                    <CheckCircle size={13} />
                    Connected
                  </span>
                ) : (
                  <span className="flex items-center gap-1.5 text-xs font-medium text-slate-400">
                    <XCircle size={13} />
                    Not connected
                  </span>
                )}
                <button
                  className={intg?.status === 'connected' ? 'btn-secondary text-xs py-1.5' : 'btn-primary text-xs py-1.5'}
                  onClick={() =>
                    intg?.status === 'connected'
                      ? toast?.success(`${intg?.name} disconnected`)
                      : toast?.success(`Redirecting to ${intg?.name} OAuth...`)
                  }
                >
                  {intg?.status === 'connected' ? 'Disconnect' : 'Connect'}
                </button>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}