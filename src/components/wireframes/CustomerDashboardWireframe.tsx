export function CustomerDashboardWireframe() {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b-2 border-gray-300 p-4">
        <div className="flex items-center justify-between max-w-6xl mx-auto">
          <div>
            <div className="h-6 bg-gray-300 rounded w-48 mb-1"></div>
            <div className="h-4 bg-gray-200 rounded w-64"></div>
          </div>
          <div className="flex gap-3">
            <div className="h-10 w-32 bg-gray-200 border border-gray-300 rounded"></div>
            <div className="h-10 w-20 bg-gray-200 border border-gray-300 rounded"></div>
          </div>
        </div>
      </div>

      <div className="max-w-6xl mx-auto p-4 space-y-6">
        {/* Quick Actions Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="bg-white border-2 border-gray-300 rounded-lg p-6 text-center">
            <div className="w-8 h-8 bg-blue-200 rounded-full mx-auto mb-3"></div>
            <div className="h-5 bg-gray-300 rounded w-24 mx-auto mb-2"></div>
            <div className="h-4 bg-gray-200 rounded w-32 mx-auto"></div>
          </div>
          <div className="bg-white border-2 border-gray-300 rounded-lg p-6 text-center">
            <div className="w-8 h-8 bg-green-200 rounded-full mx-auto mb-3"></div>
            <div className="h-5 bg-gray-300 rounded w-24 mx-auto mb-2"></div>
            <div className="h-4 bg-gray-200 rounded w-32 mx-auto"></div>
          </div>
          <div className="bg-white border-2 border-gray-300 rounded-lg p-6 text-center">
            <div className="w-8 h-8 bg-orange-200 rounded-full mx-auto mb-3"></div>
            <div className="h-5 bg-gray-300 rounded w-24 mx-auto mb-2"></div>
            <div className="h-4 bg-gray-200 rounded w-32 mx-auto"></div>
          </div>
        </div>

        {/* Recent Orders */}
        <div className="bg-white border-2 border-gray-300 rounded-lg">
          <div className="p-4 border-b border-gray-300">
            <div className="h-6 bg-gray-300 rounded w-40 mb-1"></div>
            <div className="h-4 bg-gray-200 rounded w-56"></div>
          </div>
          <div className="p-4 space-y-3">
            <div className="flex items-center justify-between p-3 bg-gray-100 rounded">
              <div className="flex-1">
                <div className="h-4 bg-gray-300 rounded w-32 mb-1"></div>
                <div className="h-3 bg-gray-200 rounded w-48"></div>
              </div>
              <div className="text-right">
                <div className="h-6 w-16 bg-green-200 rounded mb-1"></div>
                <div className="h-3 bg-gray-200 rounded w-12"></div>
              </div>
            </div>
            <div className="flex items-center justify-between p-3 bg-gray-100 rounded">
              <div className="flex-1">
                <div className="h-4 bg-gray-300 rounded w-32 mb-1"></div>
                <div className="h-3 bg-gray-200 rounded w-48"></div>
              </div>
              <div className="text-right">
                <div className="h-6 w-16 bg-orange-200 rounded mb-1"></div>
                <div className="h-3 bg-gray-200 rounded w-12"></div>
              </div>
            </div>
          </div>
        </div>

        {/* Popular Restaurants */}
        <div className="bg-white border-2 border-gray-300 rounded-lg">
          <div className="p-4 border-b border-gray-300">
            <div className="h-6 bg-gray-300 rounded w-40 mb-1"></div>
            <div className="h-4 bg-gray-200 rounded w-56"></div>
          </div>
          <div className="p-4">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {[1, 2, 3].map((i) => (
                <div key={i} className="border border-gray-300 rounded-lg overflow-hidden">
                  <div className="h-32 bg-gray-200"></div>
                  <div className="p-3">
                    <div className="h-4 bg-gray-300 rounded w-24 mb-2"></div>
                    <div className="flex items-center gap-2">
                      <div className="w-4 h-4 bg-yellow-200 rounded"></div>
                      <div className="h-3 bg-gray-200 rounded w-16"></div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}