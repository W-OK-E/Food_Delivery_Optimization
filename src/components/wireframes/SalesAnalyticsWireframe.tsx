export function SalesAnalyticsWireframe() {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b-2 border-gray-300 p-4">
        <div className="flex items-center justify-between max-w-7xl mx-auto">
          <div className="flex items-center gap-3">
            <div className="h-10 w-20 bg-gray-200 border border-gray-300 rounded"></div>
            <div>
              <div className="h-6 bg-gray-300 rounded w-48 mb-1"></div>
              <div className="h-4 bg-gray-200 rounded w-64"></div>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <div className="h-10 w-28 bg-gray-200 border border-gray-300 rounded"></div>
            <div className="h-10 w-32 bg-gray-200 border border-gray-300 rounded"></div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto p-4 space-y-6">
        {/* Key Performance Indicators */}
        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-6 gap-4">
          {[
            { color: 'bg-green-200', icon: '💰' },
            { color: 'bg-blue-200', icon: '📦' },
            { color: 'bg-purple-200', icon: '💵' },
            { color: 'bg-yellow-200', icon: '⭐' },
            { color: 'bg-orange-200', icon: '🚚' },
            { color: 'bg-indigo-200', icon: '🔄' },
          ].map((kpi, index) => (
            <div key={index} className="bg-white border-2 border-gray-300 rounded-lg p-4">
              <div className="text-center">
                <div className={`w-6 h-6 ${kpi.color} rounded mx-auto mb-2`}>{kpi.icon}</div>
                <div className="h-6 bg-gray-300 rounded w-16 mx-auto mb-1"></div>
                <div className="h-3 bg-gray-200 rounded w-20 mx-auto mb-1"></div>
                <div className="flex items-center justify-center gap-1">
                  <div className="w-3 h-3 bg-green-300 rounded"></div>
                  <div className="h-3 bg-green-200 rounded w-8"></div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Analytics Tabs */}
        <div className="bg-white border-2 border-gray-300 rounded-lg">
          <div className="flex border-b border-gray-300">
            <div className="h-12 px-6 bg-blue-100 border-r border-gray-300 flex items-center">
              Overview
            </div>
            <div className="h-12 px-6 bg-gray-100 border-r border-gray-300 flex items-center">
              Sales Trends
            </div>
            <div className="h-12 px-6 bg-gray-100 border-r border-gray-300 flex items-center">
              Provider Performance
            </div>
            <div className="h-12 px-6 bg-gray-100 flex items-center">
              Inventory Analysis
            </div>
          </div>

          <div className="p-6 space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* Daily Sales Chart */}
              <div className="bg-white border border-gray-300 rounded-lg">
                <div className="p-4 border-b border-gray-300">
                  <div className="h-6 bg-gray-300 rounded w-48 mb-1"></div>
                  <div className="h-4 bg-gray-200 rounded w-56"></div>
                </div>
                <div className="p-4">
                  <div className="h-64 bg-gray-100 rounded flex items-end justify-around p-4">
                    {[40, 60, 45, 70, 85, 95, 75].map((height, index) => (
                      <div key={index} className="flex flex-col items-center gap-2">
                        <div 
                          className="bg-blue-300 rounded-t w-8" 
                          style={{height: `${height}%`}}
                        ></div>
                        <div className="h-3 bg-gray-300 rounded w-6"></div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Category Distribution */}
              <div className="bg-white border border-gray-300 rounded-lg">
                <div className="p-4 border-b border-gray-300">
                  <div className="h-6 bg-gray-300 rounded w-48 mb-1"></div>
                  <div className="h-4 bg-gray-200 rounded w-56"></div>
                </div>
                <div className="p-4">
                  <div className="h-64 bg-gray-100 rounded flex items-center justify-center">
                    <div className="w-48 h-48 border-8 border-gray-300 rounded-full relative">
                      <div className="absolute inset-0 rounded-full" style={{
                        background: 'conic-gradient(#3B82F6 0% 35%, #10B981 35% 60%, #F59E0B 60% 80%, #EF4444 80% 95%, #8B5CF6 95% 100%)'
                      }}></div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Provider Performance Table */}
            <div className="bg-white border border-gray-300 rounded-lg">
              <div className="p-4 border-b border-gray-300">
                <div className="h-6 bg-gray-300 rounded w-48 mb-1"></div>
                <div className="h-4 bg-gray-200 rounded w-56"></div>
              </div>
              <div className="p-4">
                <div className="space-y-4">
                  {[1, 2, 3, 4, 5].map((i) => (
                    <div key={i} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                      <div className="flex items-center gap-4">
                        <div className="w-10 h-10 bg-blue-200 rounded-full flex items-center justify-center">
                          {i}
                        </div>
                        <div>
                          <div className="h-4 bg-gray-300 rounded w-32 mb-1"></div>
                          <div className="h-3 bg-gray-200 rounded w-40"></div>
                        </div>
                      </div>
                      <div className="text-right space-y-2">
                        <div className="flex items-center gap-2">
                          <div className="h-4 bg-gray-300 rounded w-16"></div>
                          <div className="flex items-center gap-1">
                            <div className="w-4 h-4 bg-green-300 rounded"></div>
                            <div className="h-3 bg-green-200 rounded w-8"></div>
                          </div>
                        </div>
                        <div className="h-2 bg-gray-200 rounded w-32">
                          <div 
                            className="h-2 bg-blue-400 rounded" 
                            style={{width: `${60 + i * 8}%`}}
                          ></div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}