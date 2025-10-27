import { Button } from "./ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./ui/card";
import { Badge } from "./ui/badge";
import { ImageWithFallback } from "./figma/ImageWithFallback";
import { ShoppingCart, Clock, Search, User, Star } from "lucide-react";

interface MenuItem {
  id: number;
  name: string;
  price: number;
  category: string;
  rating: number;
  time: string;
  image: string;
  description: string;
}

interface CustomerDashboardProps {
  userData: any;
  onNavigate: (screen: string) => void;
  onLogout: () => void;
  cart?: {[key: number]: number};
  menuItems: MenuItem[];
}

export function CustomerDashboard({ userData, onNavigate, onLogout, cart, menuItems }: CustomerDashboardProps) {
  // Calculate cart summary with safety checks
  const safeCart = cart || {};
  const totalItems = Object.values(safeCart).reduce((sum, count) => sum + count, 0);
  const totalPrice = Object.entries(safeCart).reduce((sum, [itemId, count]) => {
    const item = menuItems.find(i => i.id === parseInt(itemId));
    return sum + (item?.price || 0) * count;
  }, 0);

  const recentOrders = [
    { id: 1, restaurant: "Campus Café", items: "Burger & Fries", status: "Delivered", time: "2 hours ago" },
    { id: 2, restaurant: "Healthy Bowls", items: "Chicken Salad", status: "Preparing", time: "30 min ago" },
  ];

  const popularRestaurants = [
    { id: 1, name: "Campus Café", rating: 4.5, time: "15-20 min", image: "https://images.unsplash.com/photo-1567199955211-2648518a7730?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmb29kJTIwZGVsaXZlcnklMjBhcHB8ZW58MXx8fHwxNzU3Mjg5NjEyfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral" },
    { id: 2, name: "Student Canteen", rating: 4.2, time: "10-15 min", image: "https://images.unsplash.com/photo-1675647699232-76b8f533b006?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzdHVkZW50JTIwY2FmZXRlcmlhJTIwZm9vZHxlbnwxfHx8fDE3NTczOTI0NDF8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral" },
    { id: 3, name: "Pizza Corner", rating: 4.7, time: "20-25 min", image: "https://images.unsplash.com/photo-1567199955211-2648518a7730?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmb29kJTIwZGVsaXZlcnklMjBhcHB8ZW58MXx8fHwxNzU3Mjg5NjEyfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral" },
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white shadow-sm p-4">
        <div className="flex items-center justify-between max-w-6xl mx-auto">
          <div>
            <h1>Hello, {userData.name}! 👋</h1>
            <p className="text-muted-foreground">What would you like to eat today?</p>
          </div>
          <div className="flex items-center gap-3">
            <Button variant="outline" onClick={() => onNavigate('track-order')}>
              <Clock className="w-4 h-4 mr-2" />
              Track Orders
            </Button>
            <Button variant="outline" onClick={onLogout}>
              <User className="w-4 h-4 mr-2" />
              Logout
            </Button>
          </div>
        </div>
      </div>

      <div className="max-w-6xl mx-auto p-4 space-y-6">
        {/* Quick Actions */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <Card 
            className="cursor-pointer hover:shadow-md transition-shadow"
            onClick={() => onNavigate('browse-menu')}
          >
            <CardContent className="p-6 text-center">
              <Search className="w-8 h-8 mx-auto mb-3 text-blue-600" />
              <h3>Browse Menu</h3>
              <p className="text-muted-foreground">Find delicious food</p>
            </CardContent>
          </Card>
          
          <Card 
            className="cursor-pointer hover:shadow-md transition-shadow"
            onClick={() => onNavigate('track-order')}
          >
            <CardContent className="p-6 text-center">
              <Clock className="w-8 h-8 mx-auto mb-3 text-green-600" />
              <h3>Track Order</h3>
              <p className="text-muted-foreground">See order status</p>
            </CardContent>
          </Card>
          
          <Card 
            className="cursor-pointer hover:shadow-md transition-shadow"
            onClick={() => onNavigate('place-order')}
          >
            <CardContent className="p-6 text-center">
              <div className="relative">
                <ShoppingCart className="w-8 h-8 mx-auto mb-3 text-orange-600" />
                {totalItems > 0 && (
                  <Badge 
                    className="absolute -top-1 -right-1 w-6 h-6 rounded-full flex items-center justify-center text-xs bg-red-500 hover:bg-red-600"
                  >
                    {totalItems}
                  </Badge>
                )}
              </div>
              <h3>My Cart</h3>
              <p className="text-muted-foreground">
                {totalItems > 0 ? `${totalItems} items - ${totalPrice.toFixed(2)}` : "Review your items"}
              </p>
            </CardContent>
          </Card>
        </div>

        {/* Recent Orders */}
        <Card>
          <CardHeader>
            <CardTitle>Your Recent Orders</CardTitle>
            <CardDescription>Track your latest food orders</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {recentOrders.map((order) => (
                <div key={order.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                  <div>
                    <h4>{order.restaurant}</h4>
                    <p className="text-muted-foreground">{order.items}</p>
                  </div>
                  <div className="text-right">
                    <Badge variant={order.status === 'Delivered' ? 'default' : 'secondary'}>
                      {order.status}
                    </Badge>
                    <p className="text-muted-foreground mt-1">{order.time}</p>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Popular Restaurants */}
        <Card>
          <CardHeader>
            <CardTitle>Popular Near You</CardTitle>
            <CardDescription>Top-rated food places on campus</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {popularRestaurants.map((restaurant) => (
                <div 
                  key={restaurant.id} 
                  className="cursor-pointer hover:shadow-md transition-shadow border rounded-lg overflow-hidden"
                  onClick={() => onNavigate('browse-menu')}
                >
                  <ImageWithFallback 
                    src={restaurant.image} 
                    alt={restaurant.name}
                    className="w-full h-32 object-cover"
                  />
                  <div className="p-3">
                    <h4>{restaurant.name}</h4>
                    <div className="flex items-center gap-2 mt-1">
                      <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                      <span>{restaurant.rating}</span>
                      <span className="text-muted-foreground">• {restaurant.time}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}