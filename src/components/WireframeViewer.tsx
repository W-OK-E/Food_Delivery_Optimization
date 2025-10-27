import { useState } from "react";
import { Button } from "./ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./ui/select";
import { Badge } from "./ui/badge";
import { LoginWireframe } from "./wireframes/LoginWireframe";
import { CustomerDashboardWireframe } from "./wireframes/CustomerDashboardWireframe";
import { BrowseMenuWireframe } from "./wireframes/BrowseMenuWireframe";
import { PlaceOrderWireframe } from "./wireframes/PlaceOrderWireframe";
import { OrderTrackingWireframe } from "./wireframes/OrderTrackingWireframe";
import { ServiceProviderDashboardWireframe } from "./wireframes/ServiceProviderDashboardWireframe";
import { ManageOrdersWireframe } from "./wireframes/ManageOrdersWireframe";
import { ManageMenuWireframe } from "./wireframes/ManageMenuWireframe";
import { AdminDashboardWireframe } from "./wireframes/AdminDashboardWireframe";
import { SalesAnalyticsWireframe } from "./wireframes/SalesAnalyticsWireframe";
import { ArrowLeft, Layout, Users, UserCheck, Shield } from "lucide-react";

interface WireframeViewerProps {
  onBack: () => void;
}

export function WireframeViewer({ onBack }: WireframeViewerProps) {
  const [selectedWireframe, setSelectedWireframe] = useState("login");

  const wireframes = [
    {
      id: "login",
      title: "Login & Register Screen",
      description: "Universal entry point for all user types",
      userType: "All Users",
      icon: <Users className="w-4 h-4" />,
      component: <LoginWireframe />
    },
    {
      id: "customer-dashboard",
      title: "Customer Dashboard",
      description: "Main hub for students with quick actions",
      userType: "Customer",
      icon: <Users className="w-4 h-4" />,
      component: <CustomerDashboardWireframe />
    },
    {
      id: "browse-menu",
      title: "Browse Menu Screen",
      description: "Food catalog with search and cart functionality",
      userType: "Customer",
      icon: <Users className="w-4 h-4" />,
      component: <BrowseMenuWireframe />
    },
    {
      id: "place-order",
      title: "Place Order & Payment",
      description: "Complete checkout process with delivery options",
      userType: "Customer",
      icon: <Users className="w-4 h-4" />,
      component: <PlaceOrderWireframe />
    },
    {
      id: "order-tracking",
      title: "Order Tracking Screen",
      description: "Real-time order status with progress tracking",
      userType: "Customer",
      icon: <Users className="w-4 h-4" />,
      component: <OrderTrackingWireframe />
    },
    {
      id: "provider-dashboard",
      title: "Service Provider Dashboard",
      description: "Restaurant management hub with order stats",
      userType: "Provider",
      icon: <UserCheck className="w-4 h-4" />,
      component: <ServiceProviderDashboardWireframe />
    },
    {
      id: "manage-orders",
      title: "Manage Orders Screen",
      description: "Order processing interface with status updates",
      userType: "Provider",
      icon: <UserCheck className="w-4 h-4" />,
      component: <ManageOrdersWireframe />
    },
    {
      id: "manage-menu",
      title: "Manage Menu Screen",
      description: "Food item management with availability controls",
      userType: "Provider",
      icon: <UserCheck className="w-4 h-4" />,
      component: <ManageMenuWireframe />
    },
    {
      id: "admin-dashboard",
      title: "Admin Dashboard",
      description: "System overview with key metrics and monitoring",
      userType: "Admin",
      icon: <Shield className="w-4 h-4" />,
      component: <AdminDashboardWireframe />
    },
    {
      id: "sales-analytics",
      title: "Sales Analytics Screen",
      description: "Comprehensive reporting with charts and insights",
      userType: "Admin",
      icon: <Shield className="w-4 h-4" />,
      component: <SalesAnalyticsWireframe />
    }
  ];

  const selectedWireframeData = wireframes.find(w => w.id === selectedWireframe);

  const getUserTypeColor = (userType: string) => {
    switch (userType) {
      case "Customer": return "bg-blue-100 text-blue-800";
      case "Provider": return "bg-green-100 text-green-800";
      case "Admin": return "bg-purple-100 text-purple-800";
      default: return "bg-gray-100 text-gray-800";
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white shadow-sm p-4">
        <div className="flex items-center justify-between max-w-7xl mx-auto">
          <div className="flex items-center gap-3">
            <Button variant="outline" onClick={onBack}>
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back to App
            </Button>
            <div>
              <h1 className="flex items-center gap-2">
                <Layout className="w-5 h-5" />
                AI Food Delivery Wireframes
              </h1>
              <p className="text-muted-foreground">Visual structure and layout for each screen</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <Select value={selectedWireframe} onValueChange={setSelectedWireframe}>
              <SelectTrigger className="w-64">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {wireframes.map((wireframe) => (
                  <SelectItem key={wireframe.id} value={wireframe.id}>
                    <div className="flex items-center gap-2">
                      {wireframe.icon}
                      {wireframe.title}
                    </div>
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto p-4">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
          {/* Wireframe List */}
          <div className="space-y-4">
            <Card>
              <CardHeader>
                <CardTitle>All Wireframes</CardTitle>
                <CardDescription>Click to view different screens</CardDescription>
              </CardHeader>
              <CardContent className="space-y-2">
                {wireframes.map((wireframe) => (
                  <div
                    key={wireframe.id}
                    onClick={() => setSelectedWireframe(wireframe.id)}
                    className={`p-3 rounded-lg cursor-pointer transition-colors ${
                      selectedWireframe === wireframe.id 
                        ? 'bg-blue-100 border-2 border-blue-300' 
                        : 'bg-gray-50 hover:bg-gray-100 border-2 border-transparent'
                    }`}
                  >
                    <div className="flex items-start gap-3">
                      {wireframe.icon}
                      <div className="flex-1 min-w-0">
                        <h4 className="truncate">{wireframe.title}</h4>
                        <p className="text-muted-foreground text-sm">{wireframe.description}</p>
                        <Badge className={`mt-1 ${getUserTypeColor(wireframe.userType)}`}>
                          {wireframe.userType}
                        </Badge>
                      </div>
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>

            {/* Wireframe Info */}
            {selectedWireframeData && (
              <Card>
                <CardHeader>
                  <CardTitle>Current Wireframe</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    <div>
                      <h4>{selectedWireframeData.title}</h4>
                      <p className="text-muted-foreground">{selectedWireframeData.description}</p>
                    </div>
                    <Badge className={getUserTypeColor(selectedWireframeData.userType)}>
                      {selectedWireframeData.userType}
                    </Badge>
                  </div>
                </CardContent>
              </Card>
            )}
          </div>

          {/* Wireframe Display */}
          <div className="lg:col-span-3">
            <Card>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div>
                    <CardTitle>{selectedWireframeData?.title}</CardTitle>
                    <CardDescription>Wireframe structure and layout</CardDescription>
                  </div>
                  <Badge className={getUserTypeColor(selectedWireframeData?.userType || "")}>
                    {selectedWireframeData?.userType}
                  </Badge>
                </div>
              </CardHeader>
              <CardContent className="p-0">
                <div className="border rounded-lg overflow-hidden">
                  {selectedWireframeData?.component}
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}