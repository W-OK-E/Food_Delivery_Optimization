export function ServiceProviderDashboardWireframe() {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b-2 border-gray-300 p-4">
        <div className="flex items-center justify-between max-w-7xl mx-auto">
          <div>
            <div className="h-6 bg-gray-300 rounded w-48 mb-1"></div>
            <div className="h-4 bg-gray-200 rounded w-56"></div>
          </div>
          <div className="flex items-center gap-3">
            <div className="h-10 w-32 bg-gray-200 border border-gray-300 rounded"></div>
            <div className="h-10 w-20 bg-gray-200 border border-gray-300 rounded"></div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto p-4 space-y-6">
        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          {[
            { color: 'bg-blue-200', icon: '📦' },
            { color: 'bg-green-200', icon: '💰' },
            { color: 'bg-purple-200', icon: '📊' },
            { color: 'bg-orange-200', icon: '⏰' },
          ].map((stat, index) => (
            <div key={index} className="bg-white border-2 border-gray-300 rounded-lg p-6">
              <div className="flex items-center gap-3">
                <div className={`w-8 h-8 ${stat.color} rounded flex items-center justify-center`}>
                  {stat.icon}
                </div>
                <div>
                  <div className="h-3 bg-gray-200 rounded w-20 mb-1"></div>
                  <div className="h-6 bg-gray-300 rounded w-12"></div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Quick Actions */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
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
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Recent Orders */}
          <div className="bg-white border-2 border-gray-300 rounded-lg">
            <div className="p-4 border-b border-gray-300">
              <div className="flex items-center justify-between">
                <div>
                  <div className="h-6 bg-gray-300 rounded w-32 mb-1"></div>
                  <div className="h-4 bg-gray-200 rounded w-40"></div>
                </div>
                <div className="h-10 w-20 bg-gray-200 border border-gray-300 rounded"></div>
              </div>
            </div>
            <div className="p-4">
              <div className="space-y-3">
                {[1, 2, 3, 4].map((i) => (
                  <div key={i} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-1">
                        <div className="h-4 bg-gray-300 rounded w-20"></div>
                        <div className="h-6 w-16 bg-orange-200 rounded"></div>
                      </div>
                      <div className="h-3 bg-gray-200 rounded w-48 mb-1"></div>
                      <div className="h-3 bg-gray-200 rounded w-20"></div>
                    </div>
                    <div className="text-right">
                      <div className="h-4 bg-gray-300 rounded w-12"></div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Popular Items */}
          <div className="bg-white border-2 border-gray-300 rounded-lg">
            <div className="p-4 border-b border-gray-300">
              <div className="h-6 bg-gray-300 rounded w-40 mb-1"></div>
              <div className="h-4 bg-gray-200 rounded w-48"></div>
            </div>
            <div className="p-4">
              <div className="space-y-3">
                {[1, 2, 3].map((i) => (
                  <div key={i} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 bg-blue-200 rounded-full flex items-center justify-center">
                        {i}
                      </div>
                      <div>
                        <div className="h-4 bg-gray-300 rounded w-24 mb-1"></div>
                        <div className="h-3 bg-gray-200 rounded w-16"></div>
                      </div>
                    </div>
                    <div className="h-4 bg-gray-300 rounded w-12"></div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Restaurant Image */}
        <div className="bg-white border-2 border-gray-300 rounded-lg">
          <div className="h-48 bg-gray-200 rounded-lg"></div>
        </div>
      </div>
    </div>
  );
}