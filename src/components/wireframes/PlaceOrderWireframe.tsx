export function PlaceOrderWireframe() {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b-2 border-gray-300 p-4">
        <div className="flex items-center gap-3 max-w-4xl mx-auto">
          <div className="h-10 w-20 bg-gray-200 border border-gray-300 rounded"></div>
          <div>
            <div className="h-6 bg-gray-300 rounded w-32 mb-1"></div>
            <div className="h-4 bg-gray-200 rounded w-48"></div>
          </div>
        </div>
      </div>

      <div className="max-w-4xl mx-auto p-4 grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Order Details */}
        <div className="lg:col-span-2 space-y-6">
          {/* Delivery Options */}
          <div className="bg-white border-2 border-gray-300 rounded-lg">
            <div className="p-4 border-b border-gray-300">
              <div className="h-6 bg-gray-300 rounded w-40 mb-1"></div>
              <div className="h-4 bg-gray-200 rounded w-56"></div>
            </div>
            <div className="p-4 space-y-3">
              <div className="flex items-center p-3 border-2 border-blue-300 bg-blue-50 rounded-lg">
                <div className="w-4 h-4 bg-blue-400 rounded-full mr-3"></div>
                <div className="flex items-center gap-3 flex-1">
                  <div className="w-5 h-5 bg-blue-200 rounded"></div>
                  <div>
                    <div className="h-4 bg-gray-300 rounded w-16 mb-1"></div>
                    <div className="h-3 bg-gray-200 rounded w-32"></div>
                  </div>
                </div>
                <div className="h-4 bg-gray-300 rounded w-8"></div>
              </div>
              <div className="flex items-center p-3 border border-gray-300 rounded-lg">
                <div className="w-4 h-4 bg-gray-300 rounded-full mr-3"></div>
                <div className="flex items-center gap-3 flex-1">
                  <div className="w-5 h-5 bg-green-200 rounded"></div>
                  <div>
                    <div className="h-4 bg-gray-300 rounded w-16 mb-1"></div>
                    <div className="h-3 bg-gray-200 rounded w-32"></div>
                  </div>
                </div>
                <div className="h-4 bg-gray-300 rounded w-8"></div>
              </div>
            </div>
          </div>

          {/* Delivery Address */}
          <div className="bg-white border-2 border-gray-300 rounded-lg">
            <div className="p-4 border-b border-gray-300">
              <div className="h-6 bg-gray-300 rounded w-40 mb-1"></div>
              <div className="h-4 bg-gray-200 rounded w-56"></div>
            </div>
            <div className="p-4 space-y-4">
              <div>
                <div className="h-4 bg-gray-300 rounded w-24 mb-2"></div>
                <div className="h-10 bg-gray-100 border border-gray-300 rounded"></div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <div className="h-4 bg-gray-300 rounded w-16 mb-2"></div>
                  <div className="h-10 bg-gray-100 border border-gray-300 rounded"></div>
                </div>
                <div>
                  <div className="h-4 bg-gray-300 rounded w-20 mb-2"></div>
                  <div className="h-10 bg-gray-100 border border-gray-300 rounded"></div>
                </div>
              </div>
              <div>
                <div className="h-4 bg-gray-300 rounded w-32 mb-2"></div>
                <div className="h-20 bg-gray-100 border border-gray-300 rounded"></div>
              </div>
            </div>
          </div>

          {/* Payment Method */}
          <div className="bg-white border-2 border-gray-300 rounded-lg">
            <div className="p-4 border-b border-gray-300">
              <div className="h-6 bg-gray-300 rounded w-40 mb-1"></div>
              <div className="h-4 bg-gray-200 rounded w-56"></div>
            </div>
            <div className="p-4 space-y-3">
              <div className="flex items-center p-3 border-2 border-blue-300 bg-blue-50 rounded-lg">
                <div className="w-4 h-4 bg-blue-400 rounded-full mr-3"></div>
                <div className="flex items-center gap-3 flex-1">
                  <div className="w-5 h-5 bg-blue-200 rounded"></div>
                  <div>
                    <div className="h-4 bg-gray-300 rounded w-24 mb-1"></div>
                    <div className="h-3 bg-gray-200 rounded w-48"></div>
                  </div>
                </div>
              </div>
              <div className="flex items-center p-3 border border-gray-300 rounded-lg">
                <div className="w-4 h-4 bg-gray-300 rounded-full mr-3"></div>
                <div className="flex items-center gap-3 flex-1">
                  <div className="w-5 h-5 bg-green-200 rounded"></div>
                  <div>
                    <div className="h-4 bg-gray-300 rounded w-24 mb-1"></div>
                    <div className="h-3 bg-gray-200 rounded w-48"></div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Order Summary */}
        <div className="space-y-6">
          <div className="bg-white border-2 border-gray-300 rounded-lg">
            <div className="p-4 border-b border-gray-300">
              <div className="h-6 bg-gray-300 rounded w-32 mb-1"></div>
              <div className="h-4 bg-gray-200 rounded w-24"></div>
            </div>
            <div className="p-4 space-y-4">
              {/* Cart Items */}
              <div className="space-y-3">
                {[1, 2, 3].map((i) => (
                  <div key={i} className="flex justify-between items-center">
                    <div className="flex-1">
                      <div className="h-4 bg-gray-300 rounded w-24 mb-1"></div>
                      <div className="flex items-center gap-2">
                        <div className="w-6 h-6 bg-gray-200 border border-gray-300 rounded"></div>
                        <div className="h-4 bg-gray-200 rounded w-4"></div>
                        <div className="w-6 h-6 bg-gray-200 border border-gray-300 rounded"></div>
                      </div>
                    </div>
                    <div className="h-4 bg-gray-300 rounded w-12"></div>
                  </div>
                ))}
              </div>

              {/* Promo Code */}
              <div className="pt-4 border-t border-gray-300">
                <div className="h-4 bg-gray-300 rounded w-20 mb-2"></div>
                <div className="flex gap-2">
                  <div className="flex-1 h-10 bg-gray-100 border border-gray-300 rounded"></div>
                  <div className="h-10 w-16 bg-gray-200 border border-gray-300 rounded"></div>
                </div>
              </div>

              {/* Totals */}
              <div className="pt-4 border-t border-gray-300 space-y-2">
                <div className="flex justify-between">
                  <div className="h-4 bg-gray-300 rounded w-16"></div>
                  <div className="h-4 bg-gray-300 rounded w-12"></div>
                </div>
                <div className="flex justify-between">
                  <div className="h-4 bg-gray-300 rounded w-20"></div>
                  <div className="h-4 bg-gray-300 rounded w-12"></div>
                </div>
                <div className="flex justify-between">
                  <div className="h-4 bg-gray-300 rounded w-8"></div>
                  <div className="h-4 bg-gray-300 rounded w-12"></div>
                </div>
                <div className="pt-2 border-t border-gray-300 flex justify-between">
                  <div className="h-5 bg-gray-400 rounded w-12"></div>
                  <div className="h-5 bg-gray-400 rounded w-16"></div>
                </div>
              </div>

              <div className="h-12 bg-green-200 border border-green-300 rounded mt-4"></div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}