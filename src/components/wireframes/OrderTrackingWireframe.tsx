export function OrderTrackingWireframe() {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b-2 border-gray-300 p-4">
        <div className="flex items-center gap-3 max-w-4xl mx-auto">
          <div className="h-10 w-16 bg-gray-200 border border-gray-300 rounded"></div>
          <div>
            <div className="h-6 bg-gray-300 rounded w-32 mb-1"></div>
            <div className="h-4 bg-gray-200 rounded w-40"></div>
          </div>
        </div>
      </div>

      <div className="max-w-4xl mx-auto p-4 space-y-6">
        {/* Current Order */}
        <div className="bg-white border-2 border-gray-300 rounded-lg">
          <div className="p-4 border-b border-gray-300">
            <div className="flex items-center justify-between">
              <div>
                <div className="h-6 bg-gray-300 rounded w-48 mb-1"></div>
                <div className="h-4 bg-gray-200 rounded w-32"></div>
              </div>
              <div className="h-6 w-20 bg-orange-200 rounded"></div>
            </div>
          </div>
          <div className="p-4 space-y-6">
            {/* Progress Bar */}
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div className="h-4 bg-gray-300 rounded w-24"></div>
                <div className="h-4 bg-gray-200 rounded w-32"></div>
              </div>
              <div className="h-2 bg-gray-200 rounded">
                <div className="h-2 bg-orange-400 rounded w-3/5"></div>
              </div>
              <div className="h-4 bg-gray-200 rounded w-64"></div>
            </div>

            {/* Tracking Steps */}
            <div className="space-y-4">
              <div className="h-5 bg-gray-300 rounded w-24"></div>
              <div className="space-y-3">
                {[
                  { completed: true, color: 'bg-green-200' },
                  { completed: true, color: 'bg-green-200' },
                  { completed: true, color: 'bg-green-200' },
                  { completed: false, color: 'bg-gray-200' },
                  { completed: false, color: 'bg-gray-200' },
                ].map((step, index) => (
                  <div key={index} className={`flex items-center gap-3 p-3 rounded-lg ${step.completed ? 'bg-green-50' : 'bg-gray-50'}`}>
                    <div className={`w-5 h-5 ${step.color} rounded`}></div>
                    <div className="flex-1">
                      <div className="h-4 bg-gray-300 rounded w-32 mb-1"></div>
                    </div>
                    <div className="h-3 bg-gray-200 rounded w-16"></div>
                  </div>
                ))}
              </div>
            </div>

            {/* Order Details */}
            <div className="pt-4 border-t border-gray-300">
              <div className="h-5 bg-gray-300 rounded w-24 mb-3"></div>
              <div className="space-y-2">
                {[1, 2, 3].map((i) => (
                  <div key={i} className="flex justify-between">
                    <div className="h-4 bg-gray-300 rounded w-24"></div>
                  </div>
                ))}
                <div className="border-t pt-2 mt-2">
                  <div className="flex justify-between">
                    <div className="h-4 bg-gray-400 rounded w-12"></div>
                    <div className="h-4 bg-gray-400 rounded w-16"></div>
                  </div>
                </div>
              </div>
            </div>

            {/* Contact Options */}
            <div className="flex gap-3 pt-4 border-t border-gray-300">
              <div className="flex-1 h-10 bg-gray-200 border border-gray-300 rounded"></div>
              <div className="flex-1 h-10 bg-gray-200 border border-gray-300 rounded"></div>
            </div>
          </div>
        </div>

        {/* Order History */}
        <div className="bg-white border-2 border-gray-300 rounded-lg">
          <div className="p-4 border-b border-gray-300">
            <div className="h-6 bg-gray-300 rounded w-32 mb-1"></div>
            <div className="h-4 bg-gray-200 rounded w-40"></div>
          </div>
          <div className="p-4">
            <div className="space-y-3">
              {[1, 2, 3].map((i) => (
                <div key={i} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                  <div>
                    <div className="h-4 bg-gray-300 rounded w-32 mb-1"></div>
                    <div className="h-3 bg-gray-200 rounded w-48 mb-1"></div>
                    <div className="h-3 bg-gray-200 rounded w-20"></div>
                  </div>
                  <div className="text-right">
                    <div className="h-6 w-16 bg-green-200 rounded mb-1"></div>
                    <div className="h-3 bg-gray-200 rounded w-12"></div>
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