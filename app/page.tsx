'use client';

import React, { useState, useEffect } from 'react';

interface CryptoData {
  id: string;
  rank: number;
  name: string;
  symbol: string;
  price_usd: string;
}

export default function CryptoTickerPage() {
  const [cryptoData, setCryptoData] = useState<CryptoData[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchCryptoData = async () => {
    setLoading(true);
    setError(null);
    
    try {
      const response = await fetch('https://api.coinlore.net/api/tickers/');
      
      if (!response.ok) {
        throw new Error('Gagal mengambil data');
      }
      
      const result = await response.json();
      
      const topCryptos = result.data.slice(0, 7);
      setCryptoData(topCryptos);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Terjadi kesalahan');
      console.error('Error fetching crypto data:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCryptoData();
  }, []);

  return (
    <div className="min-h-screen bg-gray-100 p-4">
      <div className="max-w-md mx-auto">
        <div className="mb-4">
          <button
            onClick={fetchCryptoData}
            disabled={loading}
            className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 px-6 rounded-lg shadow-md transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {loading ? 'Loading...' : 'Refresh'}
          </button>
        </div>

        {error && (
          <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded mb-4">
            {error}
          </div>
        )}

        <div className="bg-yellow-50 rounded-lg shadow-lg overflow-hidden border-2 border-yellow-300">
          <div className="grid grid-cols-3 bg-yellow-100 border-b-2 border-yellow-300">
            <div className="px-4 py-3 text-sm font-semibold text-gray-700 border-r border-yellow-300">
              Rank
            </div>
            <div className="px-4 py-3 text-sm font-semibold text-gray-700 border-r border-yellow-300">
              Bitcoin
            </div>
            <div className="px-4 py-3 text-sm font-semibold text-gray-700">
              USD
            </div>
          </div>

          {loading && cryptoData.length === 0 ? (
            <div className="text-center py-8 text-gray-500">
              Memuat data...
            </div>
          ) : (
            cryptoData.map((crypto, index) => (
              <div key={crypto.id}>
                <div className="grid grid-cols-3">
                  <div className="px-4 py-4 border-r border-yellow-300 flex items-center">
                    <span className="text-2xl font-bold text-gray-800">
                      {crypto.rank}
                    </span>
                  </div>

                  <div className="px-4 py-2 border-r border-yellow-300">
                    <div className="text-xs text-gray-600 mb-1">
                      {crypto.name}
                    </div>
                    <div className="text-xl font-bold text-gray-800">
                      {crypto.symbol}
                    </div>
                  </div>

                  <div className="px-4 py-2 flex flex-col justify-center">
                    <div className="text-xs text-gray-600 mb-1">
                      USD
                    </div>
                    <div className="text-lg font-semibold text-gray-800">
                      {parseFloat(crypto.price_usd).toLocaleString('en-US', {
                        minimumFractionDigits: 2,
                        maximumFractionDigits: 6
                      })}
                    </div>
                  </div>
                </div>
                
                {index < cryptoData.length - 1 && (
                  <div className="border-b border-yellow-200"></div>
                )}
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
