import { useState } from "react";
import { Button } from "./ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./ui/card";
import { Badge } from "./ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "./ui/tabs";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./ui/select";
import { ArrowLeft, Clock, CheckCircle, AlertCircle, Phone, MapPin } from "lucide-react";

interface ManageOrdersScreenProps {
  onNavigate: (screen: string) => void;
}

export function ManageOrdersScreen({ onNavigate }: ManageOrdersScreenProps) {
  const [orders, setOrders] = useState([
    { 
      id: "ORD-001", 
      customer: "John Student", 
      items: [
        { name: "Classic Burger", quantity: 1, price: 8.99 },
        { name: "Fries", quantity: 1, price: 3.50 }
      ], 
      total: 12.49, 
      status: "new", 
      time: "2 min ago", 
      type: "pickup",
      phone: "+1 (555) 123-4567",
      address: "Student Center, Room 205"
    },
    { 
      id: "ORD-002", 
      customer: "Sarah Martinez", 
      items: [
        { name: "Chicken Salad", quantity: 1, price: 7.50 }
      ], 
      total: 7.50, 
      status: "preparing", 
      time: "8 min ago", 
      type: "delivery",
      phone: "+1 (555) 987-6543",
      address: "North Hall, Apt 304"
    },
    { 
      id: "ORD-003", 
      customer: "Mike Davis", 
      items: [
        { name: "Pizza Margherita", quantity: 1, price: 12.99 }
      ], 
      total: 12.99, 
      status: "ready", 
      time: "15 min ago", 
      type: "pickup",
      phone: "+1 (555) 456-7890",
      address: "Library Pickup Counter"
    },
    { 
      id: "ORD-004", 
      customer: "Lisa Kim", 
      items: [
        { name: "Fish & Chips", quantity: 1, price: 9.99 }
      ], 
      total: 9.99, 
      status: "completed", 
      time: "45 min ago", 
      type: "delivery",
      phone: "+1 (555) 321-0987",
      address: "South Dorm, Room 512"
    },
  ]);

  const updateOrderStatus = (orderId: string, newStatus: string) => {
    setOrders(orders.map(order => 
      order.id === orderId ? { ...order, status: newStatus } : order
    ));
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'new': return 'bg-red-100 text-red-800';
      case 'preparing': return 'bg-orange-100 text-orange-800';
      case 'ready': return 'bg-green-100 text-green-800';
      case 'completed': return 'bg-blue-100 text-blue-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'new': return <AlertCircle className="w-4 h-4" />;
      case 'preparing': return <Clock className="w-4 h-4" />;
      case 'ready': return <CheckCircle className="w-4 h-4" />;
      case 'completed': return <CheckCircle className="w-4 h-4" />;
      default: return <Clock className="w-4 h-4" />;
    }
  };

  const filterOrdersByStatus = (status: string) => {
    if (status === 'all') return orders;
    return orders.filter(order => order.status === status);
  };

  const OrderCard = ({ order }: { order: any }) => (
    <Card className="mb-4">
      <CardHeader>
        <div className="flex items-center justify-between">
          <div>
            <CardTitle className="flex items-center gap-2">
              {order.id}
              <Badge className={getStatusColor(order.status)}>
                {getStatusIcon(order.status)}
                {order.status.charAt(0).toUpperCase() + order.status.slice(1)}
              </Badge>
            </CardTitle>
            <CardDescription>{order.customer} • {order.time}</CardDescription>
          </div>
          <div className="text-right">
            <h4>${order.total}</h4>
            <Badge variant="outline">
              {order.type.charAt(0).toUpperCase() + order.type.slice(1)}
            </Badge>
          </div>
        </div>
      </CardHeader>
      <CardContent className="space-y-4">
        {/* Order Items */}
        <div>
          <h4 className="mb-2">Order Items</h4>
          <div className="space-y-1">
            {order.items.map((item: any, index: number) => (
              <div key={index} className="flex justify-between text-muted-foreground">
                <span>{item.quantity}x {item.name}</span>
                <span>${(item.price * item.quantity).toFixed(2)}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Customer Info */}
        <div className="flex items-center gap-4 text-muted-foreground">
          <div className="flex items-center gap-1">
            <Phone className="w-4 h-4" />
            <span>{order.phone}</span>
          </div>
          <div className="flex items-center gap-1">
            <MapPin className="w-4 h-4" />
            <span>{order.address}</span>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex gap-2 pt-2 border-t">
          {order.status === 'new' && (
            <Button 
              onClick={() => updateOrderStatus(order.id, 'preparing')}
              className="bg-orange-600 hover:bg-orange-700"
            >
              Confirm & Start Preparing
            </Button>
          )}
          {order.status === 'preparing' && (
            <Button 
              onClick={() => updateOrderStatus(order.id, 'ready')}
              className="bg-green-600 hover:bg-green-700"
            >
              Mark as Ready
            </Button>
          )}
          {order.status === 'ready' && (
            <Button 
              onClick={() => updateOrderStatus(order.id, 'completed')}
              className="bg-blue-600 hover:bg-blue-700"
            >
              Mark as {order.type === 'pickup' ? 'Picked Up' : 'Delivered'}
            </Button>
          )}
          <Button variant="outline">
            <Phone className="w-4 h-4 mr-2" />
            Call Customer
          </Button>
        </div>
      </CardContent>
    </Card>
  );

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white shadow-sm p-4">
        <div className="flex items-center gap-3 max-w-6xl mx-auto">
          <Button variant="outline" onClick={() => onNavigate('provider-dashboard')}>
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to Dashboard
          </Button>
          <div>
            <h1>Manage Orders</h1>
            <p className="text-muted-foreground">Track and update order status</p>
          </div>
        </div>
      </div>

      <div className="max-w-6xl mx-auto p-4">
        <Tabs defaultValue="all" className="space-y-4">
          <TabsList className="grid w-full grid-cols-5">
            <TabsTrigger value="all">All Orders ({orders.length})</TabsTrigger>
            <TabsTrigger value="new">New ({filterOrdersByStatus('new').length})</TabsTrigger>
            <TabsTrigger value="preparing">Preparing ({filterOrdersByStatus('preparing').length})</TabsTrigger>
            <TabsTrigger value="ready">Ready ({filterOrdersByStatus('ready').length})</TabsTrigger>
            <TabsTrigger value="completed">Completed ({filterOrdersByStatus('completed').length})</TabsTrigger>
          </TabsList>

          <TabsContent value="all">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
              {orders.map((order) => (
                <OrderCard key={order.id} order={order} />
              ))}
            </div>
          </TabsContent>

          <TabsContent value="new">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
              {filterOrdersByStatus('new').map((order) => (
                <OrderCard key={order.id} order={order} />
              ))}
            </div>
            {filterOrdersByStatus('new').length === 0 && (
              <Card>
                <CardContent className="p-8 text-center">
                  <CheckCircle className="w-16 h-16 mx-auto mb-4 text-muted-foreground" />
                  <h3>No new orders</h3>
                  <p className="text-muted-foreground">All orders have been processed</p>
                </CardContent>
              </Card>
            )}
          </TabsContent>

          <TabsContent value="preparing">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
              {filterOrdersByStatus('preparing').map((order) => (
                <OrderCard key={order.id} order={order} />
              ))}
            </div>
            {filterOrdersByStatus('preparing').length === 0 && (
              <Card>
                <CardContent className="p-8 text-center">
                  <Clock className="w-16 h-16 mx-auto mb-4 text-muted-foreground" />
                  <h3>No orders being prepared</h3>
                  <p className="text-muted-foreground">Orders in preparation will appear here</p>
                </CardContent>
              </Card>
            )}
          </TabsContent>

          <TabsContent value="ready">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
              {filterOrdersByStatus('ready').map((order) => (
                <OrderCard key={order.id} order={order} />
              ))}
            </div>
            {filterOrdersByStatus('ready').length === 0 && (
              <Card>
                <CardContent className="p-8 text-center">
                  <CheckCircle className="w-16 h-16 mx-auto mb-4 text-muted-foreground" />
                  <h3>No orders ready</h3>
                  <p className="text-muted-foreground">Ready orders will appear here</p>
                </CardContent>
              </Card>
            )}
          </TabsContent>

          <TabsContent value="completed">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
              {filterOrdersByStatus('completed').map((order) => (
                <OrderCard key={order.id} order={order} />
              ))}
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}