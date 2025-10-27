export function AdminDashboardWireframe() {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b-2 border-gray-300 p-4">
        <div className="flex items-center justify-between max-w-7xl mx-auto">
          <div>
            <div className="h-6 bg-gray-300 rounded w-40 mb-1"></div>
            <div className="h-4 bg-gray-200 rounded w-64"></div>
          </div>
          <div className="flex items-center gap-3">
            <div className="h-10 w-32 bg-gray-200 border border-gray-300 rounded"></div>
            <div className="h-10 w-20 bg-gray-200 border border-gray-300 rounded"></div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto p-4 space-y-6">
        {/* Key Metrics */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {[
            { color: 'bg-blue-200', icon: '📦' },
            { color: 'bg-green-200', icon: '💰' },
            { color: 'bg-purple-200', icon: '👥' },
            { color: 'bg-orange-200', icon: '👤' },
          ].map((metric, index) => (
            <div key={index} className="bg-white border-2 border-gray-300 rounded-lg p-6">
              <div className="flex items-center gap-3">
                <div className={`w-8 h-8 ${metric.color} rounded flex items-center justify-center`}>
                  {metric.icon}
                </div>
                <div>
                  <div className="h-3 bg-gray-200 rounded w-20 mb-1"></div>
                  <div className="h-6 bg-gray-300 rounded w-12 mb-1"></div>
                  <div className="h-3 bg-gray-200 rounded w-16"></div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Quick Actions */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div className="bg-white border-2 border-gray-300 rounded-lg p-6 text-center">
            <div className="w-8 h-8 bg-blue-200 rounded mx-auto mb-3"></div>
            <div className="h-5 bg-gray-300 rounded w-32 mx-auto mb-2"></div>
            <div className="h-4 bg-gray-200 rounded w-40 mx-auto"></div>
          </div>
          <div className="bg-white border-2 border-gray-300 rounded-lg p-6 text-center">
            <div className="w-8 h-8 bg-green-200 rounded mx-auto mb-3"></div>
            <div className="h-5 bg-gray-300 rounded w-32 mx-auto mb-2"></div>
            <div className="h-4 bg-gray-200 rounded w-40 mx-auto"></div>
          </div>
          <div className="bg-white border-2 border-gray-300 rounded-lg p-6 text-center">
            <div className="w-8 h-8 bg-purple-200 rounded mx-auto mb-3"></div>
            <div className="h-5 bg-gray-300 rounded w-32 mx-auto mb-2"></div>
            <div className="h-4 bg-gray-200 rounded w-40 mx-auto"></div>
          </div>
          <div className="bg-white border-2 border-gray-300 rounded-lg p-6 text-center">
            <div className="w-8 h-8 bg-orange-200 rounded mx-auto mb-3"></div>
            <div className="h-5 bg-gray-300 rounded w-32 mx-auto mb-2"></div>
            <div className="h-4 bg-gray-200 rounded w-40 mx-auto"></div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Top Performing Providers */}
          <div className="bg-white border-2 border-gray-300 rounded-lg">
            <div className="p-4 border-b border-gray-300">
              <div className="h-6 bg-gray-300 rounded w-48 mb-1"></div>
              <div className="h-4 bg-gray-200 rounded w-56"></div>
            </div>
            <div className="p-4">
              <div className="space-y-4">
                {[1, 2, 3, 4].map((i) => (
                  <div key={i} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 bg-blue-200 rounded-full flex items-center justify-center">
                        {i}
                      </div>
                      <div>
                        <div className="h-4 bg-gray-300 rounded w-24 mb-1"></div>
                        <div className="h-3 bg-gray-200 rounded w-32"></div>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="h-4 bg-gray-300 rounded w-12 mb-1"></div>
                      <div className="w-24 h-2 bg-gray-200 rounded">
                        <div className="h-2 bg-blue-400 rounded" style={{width: `${60 + i * 10}%`}}></div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Recent System Activity */}
          <div className="bg-white border-2 border-gray-300 rounded-lg">
            <div className="p-4 border-b border-gray-300">
              <div className="h-6 bg-gray-300 rounded w-32 mb-1"></div>
              <div className="h-4 bg-gray-200 rounded w-48"></div>
            </div>
            <div className="p-4">
              <div className="space-y-3">
                {[
                  { color: 'bg-green-200' },
                  { color: 'bg-blue-200' },
                  { color: 'bg-gray-200' },
                  { color: 'bg-green-200' },
                  { color: 'bg-blue-200' },
                ].map((activity, index) => (
                  <div key={index} className="flex items-start gap-3 p-3 bg-gray-50 rounded-lg">
                    <div className={`w-4 h-4 ${activity.color} rounded`}></div>
                    <div className="flex-1">
                      <div className="h-4 bg-gray-300 rounded w-48 mb-1"></div>
                      <div className="h-3 bg-gray-200 rounded w-20"></div>
                    </div>
                  </div>
                ))}
              </div>
              <div className="h-10 bg-gray-200 border border-gray-300 rounded w-full mt-4"></div>
            </div>
          </div>
        </div>

        {/* System Health Overview */}
        <div className="bg-white border-2 border-gray-300 rounded-lg">
          <div className="p-4 border-b border-gray-300">
            <div className="h-6 bg-gray-300 rounded w-48 mb-1"></div>
            <div className="h-4 bg-gray-200 rounded w-56"></div>
          </div>
          <div className="p-4">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <div className="h-4 bg-gray-300 rounded w-32"></div>
                  <div className="h-6 w-20 bg-green-200 rounded"></div>
                </div>
                <div className="h-2 bg-gray-200 rounded">
                  <div className="h-2 bg-green-400 rounded w-full"></div>
                </div>
                <div className="h-3 bg-gray-200 rounded w-16"></div>
              </div>
              
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <div className="h-4 bg-gray-300 rounded w-28"></div>
                  <div className="h-6 w-20 bg-green-200 rounded"></div>
                </div>
                <div className="h-2 bg-gray-200 rounded">
                  <div className="h-2 bg-green-400 rounded w-full"></div>
                </div>
                <div className="h-3 bg-gray-200 rounded w-20"></div>
              </div>
              
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <div className="h-4 bg-gray-300 rounded w-36"></div>
                  <div className="h-6 w-20 bg-yellow-200 rounded"></div>
                </div>
                <div className="h-2 bg-gray-200 rounded">
                  <div className="h-2 bg-yellow-400 rounded w-4/5"></div>
                </div>
                <div className="h-3 bg-gray-200 rounded w-32"></div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}