export function ManageMenuWireframe() {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b-2 border-gray-300 p-4">
        <div className="flex items-center justify-between max-w-6xl mx-auto">
          <div className="flex items-center gap-3">
            <div className="h-10 w-20 bg-gray-200 border border-gray-300 rounded"></div>
            <div>
              <div className="h-6 bg-gray-300 rounded w-32 mb-1"></div>
              <div className="h-4 bg-gray-200 rounded w-56"></div>
            </div>
          </div>
          <div className="h-10 w-32 bg-green-200 border border-green-300 rounded"></div>
        </div>
      </div>

      <div className="max-w-6xl mx-auto p-4 space-y-6">
        {/* Menu Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="bg-white border-2 border-gray-300 rounded-lg p-6">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center">
                🍽️
              </div>
              <div>
                <div className="h-3 bg-gray-200 rounded w-20 mb-1"></div>
                <div className="h-6 bg-gray-300 rounded w-8"></div>
              </div>
            </div>
          </div>
          <div className="bg-white border-2 border-gray-300 rounded-lg p-6">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center">
                ✅
              </div>
              <div>
                <div className="h-3 bg-gray-200 rounded w-16 mb-1"></div>
                <div className="h-6 bg-gray-300 rounded w-8"></div>
              </div>
            </div>
          </div>
          <div className="bg-white border-2 border-gray-300 rounded-lg p-6">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-orange-100 rounded-full flex items-center justify-center">
                💰
              </div>
              <div>
                <div className="h-3 bg-gray-200 rounded w-20 mb-1"></div>
                <div className="h-6 bg-gray-300 rounded w-12"></div>
              </div>
            </div>
          </div>
        </div>

        {/* Menu Items Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {[1, 2, 3].map((i) => (
            <div key={i} className="bg-white border-2 border-gray-300 rounded-lg overflow-hidden">
              {/* Image */}
              <div className="h-48 bg-gray-200 relative">
                <div className="absolute top-2 right-2 flex gap-2">
                  <div className="h-6 w-16 bg-green-200 rounded"></div>
                  <div className="h-6 w-16 bg-blue-200 rounded"></div>
                </div>
              </div>
              
              {/* Content */}
              <div className="p-4">
                <div className="flex items-start justify-between mb-2">
                  <div className="flex-1">
                    <div className="h-5 bg-gray-300 rounded w-32 mb-1"></div>
                    <div className="h-4 bg-gray-200 rounded w-48 mb-2"></div>
                  </div>
                  <div className="h-6 bg-gray-300 rounded w-16"></div>
                </div>
                
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center gap-2">
                    <div className="w-4 h-4 bg-yellow-200 rounded"></div>
                    <div className="h-3 bg-gray-200 rounded w-8"></div>
                    <div className="h-3 bg-gray-200 rounded w-16"></div>
                  </div>
                </div>
                
                {/* Availability Toggle */}
                <div className="flex items-center justify-between mb-3">
                  <div className="h-4 bg-gray-300 rounded w-32"></div>
                  <div className="w-10 h-6 bg-green-200 rounded-full"></div>
                </div>
                
                {/* Action Buttons */}
                <div className="flex gap-2">
                  <div className="flex-1 h-10 bg-gray-200 border border-gray-300 rounded"></div>
                  <div className="h-10 w-10 bg-red-200 border border-red-300 rounded"></div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}