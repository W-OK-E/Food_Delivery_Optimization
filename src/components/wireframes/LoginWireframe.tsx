export function LoginWireframe() {
  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center p-4">
      <div className="w-full max-w-md bg-white border-2 border-gray-300 rounded-lg p-6">
        {/* Header */}
        <div className="text-center mb-6">
          <div className="h-8 bg-gray-300 rounded mb-2"></div>
          <div className="h-4 bg-gray-200 rounded w-3/4 mx-auto"></div>
        </div>
        
        {/* Tabs */}
        <div className="flex border border-gray-300 rounded mb-6">
          <div className="flex-1 h-10 bg-gray-200 border-r border-gray-300 flex items-center justify-center">
            Login
          </div>
          <div className="flex-1 h-10 bg-gray-100 flex items-center justify-center">
            Register
          </div>
        </div>
        
        {/* Form Fields */}
        <div className="space-y-4 mb-6">
          <div>
            <div className="h-4 bg-gray-300 rounded w-16 mb-2"></div>
            <div className="h-10 bg-gray-100 border border-gray-300 rounded"></div>
          </div>
          <div>
            <div className="h-4 bg-gray-300 rounded w-20 mb-2"></div>
            <div className="h-10 bg-gray-100 border border-gray-300 rounded"></div>
          </div>
          <div>
            <div className="h-4 bg-gray-300 rounded w-24 mb-2"></div>
            <div className="h-10 bg-gray-100 border border-gray-300 rounded"></div>
          </div>
        </div>
        
        {/* Action Buttons */}
        <div className="space-y-2">
          <div className="h-10 bg-blue-200 border border-blue-300 rounded flex items-center justify-center">
            Login as Student
          </div>
          <div className="h-10 bg-gray-100 border border-gray-300 rounded flex items-center justify-center">
            Login as Food Provider
          </div>
          <div className="h-10 bg-gray-100 border border-gray-300 rounded flex items-center justify-center">
            Login as Admin
          </div>
        </div>
      </div>
    </div>
  );
}