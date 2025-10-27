export function BrowseMenuWireframe() {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b-2 border-gray-300 p-4">
        <div className="flex items-center justify-between max-w-6xl mx-auto">
          <div className="flex items-center gap-3">
            <div className="h-10 w-16 bg-gray-200 border border-gray-300 rounded"></div>
            <div>
              <div className="h-6 bg-gray-300 rounded w-32 mb-1"></div>
              <div className="h-4 bg-gray-200 rounded w-40"></div>
            </div>
          </div>
          <div className="h-10 w-48 bg-green-200 border border-green-300 rounded"></div>
        </div>
      </div>

      <div className="max-w-6xl mx-auto p-4 space-y-6">
        {/* Search Bar */}
        <div className="bg-white border-2 border-gray-300 rounded-lg p-4">
          <div className="h-10 bg-gray-100 border border-gray-300 rounded flex items-center px-3">
            <div className="w-4 h-4 bg-gray-300 rounded mr-2"></div>
            <div className="h-4 bg-gray-200 rounded w-64"></div>
          </div>
        </div>

        {/* Categories */}
        <div className="flex gap-2 overflow-x-auto">
          {['All', 'Burgers', 'Healthy', 'Pizza', 'Seafood'].map((category) => (
            <div key={category} className="h-8 px-4 bg-gray-200 border border-gray-300 rounded-full flex items-center whitespace-nowrap">
              {category}
            </div>
          ))}
        </div>

        {/* Menu Items Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {[1, 2, 3, 4, 5, 6].map((i) => (
            <div key={i} className="bg-white border-2 border-gray-300 rounded-lg overflow-hidden">
              {/* Image */}
              <div className="h-48 bg-gray-200 relative">
                <div className="absolute top-2 right-2 h-6 w-16 bg-blue-200 rounded"></div>
              </div>
              
              {/* Content */}
              <div className="p-4">
                <div className="flex items-start justify-between mb-2">
                  <div className="flex-1">
                    <div className="h-5 bg-gray-300 rounded w-32 mb-1"></div>
                    <div className="h-4 bg-gray-200 rounded w-48"></div>
                  </div>
                  <div className="text-right">
                    <div className="flex items-center gap-1 mb-1">
                      <div className="w-4 h-4 bg-yellow-200 rounded"></div>
                      <div className="h-3 bg-gray-200 rounded w-8"></div>
                    </div>
                    <div className="h-3 bg-gray-200 rounded w-12"></div>
                  </div>
                </div>
                
                <div className="flex items-center justify-between">
                  <div className="h-6 bg-gray-300 rounded w-16"></div>
                  <div className="h-10 w-24 bg-blue-200 border border-blue-300 rounded"></div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}