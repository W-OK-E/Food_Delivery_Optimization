import { Button } from "./ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./ui/card";
import { Badge } from "./ui/badge";
import { Progress } from "./ui/progress";
import { ArrowLeft, MapPin, Clock, Phone, CheckCircle, Truck, ChefHat } from "lucide-react";

interface OrderTrackingScreenProps {
  onNavigate: (screen: string) => void;
}

export function OrderTrackingScreen({ onNavigate }: OrderTrackingScreenProps) {
  const currentOrder = {
    id: "ORD-2024-001",
    restaurant: "Campus Café",
    items: ["Classic Burger", "Chicken Salad", "Soft Drink"],
    total: 18.48,
    status: "preparing",
    estimatedTime: "15-20 minutes",
    placedAt: "2:30 PM",
    progress: 60
  };

  const orderHistory = [
    { id: "ORD-2024-002", restaurant: "Pizza Corner", items: ["Margherita Pizza"], total: 12.99, status: "delivered", date: "Yesterday" },
    { id: "ORD-2024-003", restaurant: "Healthy Bowls", items: ["Veggie Wrap", "Juice"], total: 9.50, status: "delivered", date: "2 days ago" },
    { id: "ORD-2024-004", restaurant: "Student Canteen", items: ["Fish & Chips"], total: 9.99, status: "delivered", date: "3 days ago" },
  ];

  const trackingSteps = [
    { label: "Order Placed", icon: CheckCircle, completed: true, time: "2:30 PM" },
    { label: "Restaurant Confirmed", icon: CheckCircle, completed: true, time: "2:32 PM" },
    { label: "Preparing Food", icon: ChefHat, completed: true, time: "2:35 PM" },
    { label: "Ready for Pickup/Delivery", icon: Truck, completed: false, time: "2:50 PM (Est.)" },
    { label: "Delivered", icon: CheckCircle, completed: false, time: "3:00 PM (Est.)" },
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white shadow-sm p-4">
        <div className="flex items-center gap-3 max-w-6xl mx-auto">
          <Button variant="outline" onClick={() => onNavigate('customer-dashboard')}>
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back
          </Button>
          <div>
            <h1>Track Your Order</h1>
            <p className="text-muted-foreground">Follow your food journey</p>
          </div>
        </div>
      </div>

      <div className="max-w-4xl mx-auto p-4 space-y-6">
        {/* Current Order */}
        <Card>
          <CardHeader>
            <div className="flex items-center justify-between">
              <div>
                <CardTitle>Current Order: {currentOrder.id}</CardTitle>
                <CardDescription>{currentOrder.restaurant}</CardDescription>
              </div>
              <Badge variant="secondary" className="bg-orange-100 text-orange-800">
                {currentOrder.status.charAt(0).toUpperCase() + currentOrder.status.slice(1)}
              </Badge>
            </div>
          </CardHeader>
          <CardContent className="space-y-6">
            {/* Order Progress */}
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <span>Order Progress</span>
                <span className="text-muted-foreground">Estimated: {currentOrder.estimatedTime}</span>
              </div>
              <Progress value={currentOrder.progress} className="h-2" />
              <p className="text-muted-foreground">Your food is being prepared with care!</p>
            </div>

            {/* Tracking Steps */}
            <div className="space-y-4">
              <h4>Order Status</h4>
              <div className="space-y-3">
                {trackingSteps.map((step, index) => {
                  const Icon = step.icon;
                  return (
                    <div 
                      key={index} 
                      className={`flex items-center gap-3 p-3 rounded-lg ${
                        step.completed ? 'bg-green-50' : 'bg-gray-50'
                      }`}
                    >
                      <Icon 
                        className={`w-5 h-5 ${
                          step.completed ? 'text-green-600' : 'text-gray-400'
                        }`} 
                      />
                      <div className="flex-1">
                        <span className={step.completed ? 'text-green-800' : 'text-gray-600'}>
                          {step.label}
                        </span>
                      </div>
                      <span className="text-muted-foreground">{step.time}</span>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Order Details */}
            <div className="border-t pt-4">
              <h4 className="mb-3">Order Details</h4>
              <div className="space-y-2">
                {currentOrder.items.map((item, index) => (
                  <div key={index} className="flex justify-between">
                    <span>{item}</span>
                  </div>
                ))}
                <div className="border-t pt-2 mt-2">
                  <div className="flex justify-between font-semibold">
                    <span>Total</span>
                    <span>${currentOrder.total}</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Contact Options */}
            <div className="flex gap-3 pt-4 border-t">
              <Button variant="outline" className="flex-1">
                <Phone className="w-4 h-4 mr-2" />
                Call Restaurant
              </Button>
              <Button variant="outline" className="flex-1">
                <MapPin className="w-4 h-4 mr-2" />
                View Location
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Order History */}
        <Card>
          <CardHeader>
            <CardTitle>Order History</CardTitle>
            <CardDescription>Your previous orders</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {orderHistory.map((order) => (
                <div key={order.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                  <div>
                    <h4>{order.restaurant}</h4>
                    <p className="text-muted-foreground">{order.items.join(", ")}</p>
                    <p className="text-muted-foreground">{order.date}</p>
                  </div>
                  <div className="text-right">
                    <Badge variant="default" className="bg-green-100 text-green-800">
                      Delivered
                    </Badge>
                    <p className="mt-1">${order.total}</p>
                  </div>
                </div>
              ))}
            </div>
            
            {orderHistory.length === 0 && (
              <div className="text-center py-8">
                <Clock className="w-16 h-16 mx-auto mb-4 text-muted-foreground" />
                <h3>No previous orders</h3>
                <p className="text-muted-foreground">Your order history will appear here</p>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}