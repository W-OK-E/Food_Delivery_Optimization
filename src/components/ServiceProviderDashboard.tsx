import { Button } from "./ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./ui/card";
import { Badge } from "./ui/badge";
import { ImageWithFallback } from "./figma/ImageWithFallback";
import { ChefHat, Clock, DollarSign, ShoppingBag, Users, Settings, BarChart3, User } from "lucide-react";

interface ServiceProviderDashboardProps {
  userData: any;
  onNavigate: (screen: string) => void;
  onLogout: () => void;
}

export function ServiceProviderDashboard({ userData, onNavigate, onLogout }: ServiceProviderDashboardProps) {
  const todayStats = {
    totalOrders: 24,
    revenue: 286.75,
    avgOrderValue: 11.95,
    pendingOrders: 3
  };

  const recentOrders = [
    { id: "ORD-001", customer: "John S.", items: "Classic Burger, Fries", total: 12.50, status: "preparing", time: "5 min ago" },
    { id: "ORD-002", customer: "Sarah M.", items: "Chicken Salad", total: 7.50, status: "ready", time: "8 min ago" },
    { id: "ORD-003", customer: "Mike D.", items: "Pizza Margherita", total: 12.99, status: "delivered", time: "15 min ago" },
    { id: "ORD-004", customer: "Lisa K.", items: "Fish & Chips", total: 9.99, status: "confirmed", time: "20 min ago" },
  ];

  const popularItems = [
    { name: "Classic Burger", orders: 8, revenue: 71.92 },
    { name: "Chicken Salad", orders: 6, revenue: 45.00 },
    { name: "Pizza Margherita", orders: 4, revenue: 51.96 },
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'preparing': return 'bg-orange-100 text-orange-800';
      case 'ready': return 'bg-green-100 text-green-800';
      case 'delivered': return 'bg-blue-100 text-blue-800';
      case 'confirmed': return 'bg-yellow-100 text-yellow-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white shadow-sm p-4">
        <div className="flex items-center justify-between max-w-7xl mx-auto">
          <div>
            <h1>Welcome back, {userData.name}! 👨‍🍳</h1>
            <p className="text-muted-foreground">Manage your restaurant operations</p>
          </div>
          <div className="flex items-center gap-3">
            <Button variant="outline" onClick={() => onNavigate('manage-menu')}>
              <Settings className="w-4 h-4 mr-2" />
              Manage Menu
            </Button>
            <Button variant="outline" onClick={onLogout}>
              <User className="w-4 h-4 mr-2" />
              Logout
            </Button>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto p-4 space-y-6">
        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center gap-3">
                <ShoppingBag className="w-8 h-8 text-blue-600" />
                <div>
                  <p className="text-muted-foreground">Total Orders</p>
                  <h3>{todayStats.totalOrders}</h3>
                </div>
              </div>
            </CardContent>
          </Card>
          
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center gap-3">
                <DollarSign className="w-8 h-8 text-green-600" />
                <div>
                  <p className="text-muted-foreground">Today's Revenue</p>
                  <h3>${todayStats.revenue}</h3>
                </div>
              </div>
            </CardContent>
          </Card>
          
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center gap-3">
                <BarChart3 className="w-8 h-8 text-purple-600" />
                <div>
                  <p className="text-muted-foreground">Avg Order Value</p>
                  <h3>${todayStats.avgOrderValue}</h3>
                </div>
              </div>
            </CardContent>
          </Card>
          
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center gap-3">
                <Clock className="w-8 h-8 text-orange-600" />
                <div>
                  <p className="text-muted-foreground">Pending Orders</p>
                  <h3>{todayStats.pendingOrders}</h3>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Quick Actions */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <Card 
            className="cursor-pointer hover:shadow-md transition-shadow"
            onClick={() => onNavigate('manage-orders')}
          >
            <CardContent className="p-6 text-center">
              <ChefHat className="w-8 h-8 mx-auto mb-3 text-blue-600" />
              <h3>Manage Orders</h3>
              <p className="text-muted-foreground">View and update order status</p>
            </CardContent>
          </Card>
          
          <Card 
            className="cursor-pointer hover:shadow-md transition-shadow"
            onClick={() => onNavigate('manage-menu')}
          >
            <CardContent className="p-6 text-center">
              <Settings className="w-8 h-8 mx-auto mb-3 text-green-600" />
              <h3>Manage Menu</h3>
              <p className="text-muted-foreground">Add, edit, or remove items</p>
            </CardContent>
          </Card>
          
          <Card className="cursor-pointer hover:shadow-md transition-shadow"
            onClick={() => onNavigate('restro-sales-report')}
          >
            <CardContent className="p-6 text-center">
              <BarChart3 className="w-8 h-8 mx-auto mb-3 text-purple-600" />
              <h3>View Analytics</h3>
              <p className="text-muted-foreground">Sales reports and insights</p>
            </CardContent>
          </Card>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Recent Orders */}
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle>Recent Orders</CardTitle>
                  <CardDescription>Latest customer orders</CardDescription>
                </div>
                <Button variant="outline" onClick={() => onNavigate('manage-orders')}>
                  View All
                </Button>
              </div>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {recentOrders.map((order) => (
                  <div key={order.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                    <div className="flex-1">
                      <div className="flex items-center gap-2">
                        <h4>{order.id}</h4>
                        <Badge className={getStatusColor(order.status)}>
                          {order.status}
                        </Badge>
                      </div>
                      <p className="text-muted-foreground">{order.customer} • {order.items}</p>
                      <p className="text-muted-foreground">{order.time}</p>
                    </div>
                    <div className="text-right">
                      <span className="font-semibold">${order.total}</span>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Popular Items */}
          <Card>
            <CardHeader>
              <CardTitle>Popular Items Today</CardTitle>
              <CardDescription>Your best-selling dishes</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {popularItems.map((item, index) => (
                  <div key={index} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 bg-primary text-primary-foreground rounded-full flex items-center justify-center font-semibold">
                        {index + 1}
                      </div>
                      <div>
                        <h4>{item.name}</h4>
                        <p className="text-muted-foreground">{item.orders} orders</p>
                      </div>
                    </div>
                    <span className="font-semibold">${item.revenue}</span>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Restaurant Image */}
        <Card>
          <CardContent className="p-0">
            <ImageWithFallback
              src="https://images.unsplash.com/photo-1613197848313-c26432b7aa99?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHJlc3RhdXJhbnQlMjBraXRjaGVuJTIwbWFuYWdlbWVudHxlbnwxfHx8fDE3NTczOTI0NDN8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
              alt="Restaurant Kitchen"
              className="w-full h-48 object-cover rounded-lg"
            />
          </CardContent>
        </Card>
      </div>
    </div>
  );
}