export function ManageOrdersWireframe() {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b-2 border-gray-300 p-4">
        <div className="flex items-center gap-3 max-w-6xl mx-auto">
          <div className="h-10 w-20 bg-gray-200 border border-gray-300 rounded"></div>
          <div>
            <div className="h-6 bg-gray-300 rounded w-32 mb-1"></div>
            <div className="h-4 bg-gray-200 rounded w-48"></div>
          </div>
        </div>
      </div>

      <div className="max-w-6xl mx-auto p-4">
        {/* Status Tabs */}
        <div className="grid grid-cols-5 bg-white border-2 border-gray-300 rounded-lg mb-4">
          <div className="h-12 bg-blue-100 border-r border-gray-300 flex items-center justify-center">
            All Orders (4)
          </div>
          <div className="h-12 bg-red-100 border-r border-gray-300 flex items-center justify-center">
            New (1)
          </div>
          <div className="h-12 bg-orange-100 border-r border-gray-300 flex items-center justify-center">
            Preparing (1)
          </div>
          <div className="h-12 bg-green-100 border-r border-gray-300 flex items-center justify-center">
            Ready (1)
          </div>
          <div className="h-12 bg-gray-100 flex items-center justify-center">
            Completed (1)
          </div>
        </div>

        {/* Orders Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          {[
            { status: 'new', color: 'bg-red-100 border-red-300' },
            { status: 'preparing', color: 'bg-orange-100 border-orange-300' },
            { status: 'ready', color: 'bg-green-100 border-green-300' },
            { status: 'completed', color: 'bg-blue-100 border-blue-300' },
          ].map((order, index) => (
            <div key={index} className="bg-white border-2 border-gray-300 rounded-lg mb-4">
              <div className="p-4 border-b border-gray-300">
                <div className="flex items-center justify-between">
                  <div>
                    <div className="flex items-center gap-2 mb-1">
                      <div className="h-6 bg-gray-300 rounded w-20"></div>
                      <div className={`h-6 w-20 ${order.color} rounded`}></div>
                    </div>
                    <div className="h-4 bg-gray-200 rounded w-32"></div>
                  </div>
                  <div className="text-right">
                    <div className="h-5 bg-gray-300 rounded w-12 mb-1"></div>
                    <div className="h-4 w-16 bg-gray-200 border border-gray-300 rounded"></div>
                  </div>
                </div>
              </div>
              <div className="p-4 space-y-4">
                {/* Order Items */}
                <div>
                  <div className="h-5 bg-gray-300 rounded w-24 mb-2"></div>
                  <div className="space-y-1">
                    {[1, 2].map((i) => (
                      <div key={i} className="flex justify-between">
                        <div className="h-3 bg-gray-200 rounded w-32"></div>
                        <div className="h-3 bg-gray-200 rounded w-12"></div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Customer Info */}
                <div className="flex items-center gap-4">
                  <div className="flex items-center gap-1">
                    <div className="w-4 h-4 bg-gray-300 rounded"></div>
                    <div className="h-3 bg-gray-200 rounded w-24"></div>
                  </div>
                  <div className="flex items-center gap-1">
                    <div className="w-4 h-4 bg-gray-300 rounded"></div>
                    <div className="h-3 bg-gray-200 rounded w-32"></div>
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="flex gap-2 pt-2 border-t border-gray-300">
                  <div className="h-10 bg-blue-200 border border-blue-300 rounded flex-1"></div>
                  <div className="h-10 bg-gray-200 border border-gray-300 rounded w-32"></div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}