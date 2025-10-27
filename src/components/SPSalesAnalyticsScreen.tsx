import { Button } from "./ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "./ui/tabs";
import { Badge } from "./ui/badge";
import { Progress } from "./ui/progress";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line, PieChart, Pie, Cell } from "recharts";
import { ArrowLeft, TrendingUp, TrendingDown, DollarSign, ShoppingBag, Calendar, Download } from "lucide-react";

interface SalesAnalyticsScreenProps {
  onNavigate: (screen: string) => void;
}

export function SalesAnalyticsScreen({ onNavigate }: SalesAnalyticsScreenProps) {
  // Mock data for charts
  const dailySalesData = [
    { date: "Mon", orders: 12, revenue: 156.75 },
    { date: "Tue", orders: 19, revenue: 234.50 },
    { date: "Wed", orders: 15, revenue: 189.25 },
    { date: "Thu", orders: 22, revenue: 278.90 },
    { date: "Fri", orders: 28, revenue: 345.60 },
    { date: "Sat", orders: 35, revenue: 425.80 },
    { date: "Sun", orders: 25, revenue: 298.45 },
  ];

  const categoryData = [
    { name: "Burgers", value: 35, color: "#3B82F6" },
    { name: "Pizza", value: 25, color: "#10B981" },
    { name: "Salads", value: 20, color: "#F59E0B" },
    { name: "Beverages", value: 15, color: "#EF4444" },
    { name: "Others", value: 5, color: "#8B5CF6" },
  ];

  const providerPerformance = [
    { name: "Campus Café", orders: 45, revenue: 567.89, growth: 12.5, rating: 4.5 },
    { name: "Pizza Corner", orders: 38, revenue: 492.62, growth: 8.3, rating: 4.7 },
    { name: "Healthy Bowls", orders: 32, revenue: 384.50, growth: -2.1, rating: 4.3 },
    { name: "Student Canteen", orders: 29, revenue: 298.75, growth: 15.7, rating: 4.1 },
    { name: "Taco Stand", orders: 22, revenue: 234.80, growth: 22.4, rating: 4.6 },
  ];

  const keyMetrics = {
    totalRevenue: 2847.50,
    totalOrders: 156,
    avgOrderValue: 18.25,
    customerSatisfaction: 4.4,
    deliveryTime: 22,
    repeatCustomers: 68
  };

  const weeklyComparison = {
    thisWeek: { orders: 156, revenue: 2847.50 },
    lastWeek: { orders: 142, revenue: 2543.20 },
    growth: { orders: 9.9, revenue: 12.0 }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white shadow-sm p-4">
        <div className="flex items-center justify-between max-w-7xl mx-auto">
          <div className="flex items-center gap-3">
            <Button variant="outline" onClick={() => onNavigate('admin-dashboard')}>
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back to Dashboard
            </Button>
            <div>
              <h1>Sales Analytics & Reports</h1>
              <p className="text-muted-foreground">Comprehensive insights into platform performance</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <Button variant="outline">
              <Calendar className="w-4 h-4 mr-2" />
              Date Range
            </Button>
            <Button variant="outline">
              <Download className="w-4 h-4 mr-2" />
              Export Report
            </Button>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto p-4 space-y-6">
        {/* Key Performance Indicators */}
        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-6 gap-4">
          <Card>
            <CardContent className="p-4">
              <div className="text-center">
                <DollarSign className="w-6 h-6 mx-auto mb-2 text-green-600" />
                <h3>${keyMetrics.totalRevenue.toLocaleString()}</h3>
                <p className="text-muted-foreground">Total Revenue</p>
                <div className="flex items-center justify-center gap-1 mt-1">
                  <TrendingUp className="w-3 h-3 text-green-600" />
                  <span className="text-green-600">+{weeklyComparison.growth.revenue}%</span>
                </div>
              </div>
            </CardContent>
          </Card>
          
          <Card>
            <CardContent className="p-4">
              <div className="text-center">
                <ShoppingBag className="w-6 h-6 mx-auto mb-2 text-blue-600" />
                <h3>{keyMetrics.totalOrders}</h3>
                <p className="text-muted-foreground">Total Orders</p>
                <div className="flex items-center justify-center gap-1 mt-1">
                  <TrendingUp className="w-3 h-3 text-green-600" />
                  <span className="text-green-600">+{weeklyComparison.growth.orders}%</span>
                </div>
              </div>
            </CardContent>
          </Card>
          
          <Card>
            <CardContent className="p-4">
              <div className="text-center">
                <div className="w-6 h-6 mx-auto mb-2 bg-purple-100 rounded-full flex items-center justify-center">
                  <span className="text-purple-600">💰</span>
                </div>
                <h3>${keyMetrics.avgOrderValue}</h3>
                <p className="text-muted-foreground">Avg Order Value</p>
              </div>
            </CardContent>
          </Card>
          
          <Card>
            <CardContent className="p-4">
              <div className="text-center">
                <div className="w-6 h-6 mx-auto mb-2 bg-yellow-100 rounded-full flex items-center justify-center">
                  <span className="text-yellow-600">⭐</span>
                </div>
                <h3>{keyMetrics.customerSatisfaction}</h3>
                <p className="text-muted-foreground">Satisfaction</p>
              </div>
            </CardContent>
          </Card>
          
          <Card>
            <CardContent className="p-4">
              <div className="text-center">
                <div className="w-6 h-6 mx-auto mb-2 bg-orange-100 rounded-full flex items-center justify-center">
                  <span className="text-orange-600">🚚</span>
                </div>
                <h3>{keyMetrics.deliveryTime}m</h3>
                <p className="text-muted-foreground">Avg Delivery</p>
              </div>
            </CardContent>
          </Card>
          
          <Card>
            <CardContent className="p-4">
              <div className="text-center">
                <div className="w-6 h-6 mx-auto mb-2 bg-indigo-100 rounded-full flex items-center justify-center">
                  <span className="text-indigo-600">🔄</span>
                </div>
                <h3>{keyMetrics.repeatCustomers}%</h3>
                <p className="text-muted-foreground">Repeat Customers</p>
              </div>
            </CardContent>
          </Card>
        </div>

        <Tabs defaultValue="overview" className="space-y-4">
          <TabsList>
            <TabsTrigger value="overview">Overview</TabsTrigger>
            <TabsTrigger value="sales">Sales Trends</TabsTrigger>
            <TabsTrigger value="providers">Provider Performance</TabsTrigger>
            <TabsTrigger value="inventory">Inventory Analysis</TabsTrigger>
          </TabsList>

          <TabsContent value="overview" className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* Daily Sales Chart */}
              <Card>
                <CardHeader>
                  <CardTitle>Daily Sales Performance</CardTitle>
                  <CardDescription>Orders and revenue for the past week</CardDescription>
                </CardHeader>
                <CardContent>
                  <ResponsiveContainer width="100%" height={300}>
                    <BarChart data={dailySalesData}>
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="date" />
                      <YAxis />
                      <Tooltip 
                        formatter={(value, name) => [
                          name === 'revenue' ? `$${value}` : value,
                          name === 'revenue' ? 'Revenue' : 'Orders'
                        ]}
                      />
                      <Bar dataKey="orders" fill="#3B82F6" name="orders" />
                      <Bar dataKey="revenue" fill="#10B981" name="revenue" />
                    </BarChart>
                  </ResponsiveContainer>
                </CardContent>
              </Card>

              {/* Category Distribution */}
              <Card>
                <CardHeader>
                  <CardTitle>Popular Food Categories</CardTitle>
                  <CardDescription>Distribution of orders by food type</CardDescription>
                </CardHeader>
                <CardContent>
                  <ResponsiveContainer width="100%" height={300}>
                    <PieChart>
                      <Pie
                        data={categoryData}
                        cx="50%"
                        cy="50%"
                        outerRadius={100}
                        dataKey="value"
                        label={({ name, value }) => `${name}: ${value}%`}
                      >
                        {categoryData.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={entry.color} />
                        ))}
                      </Pie>
                      <Tooltip formatter={(value) => [`${value}%`, 'Percentage']} />
                    </PieChart>
                  </ResponsiveContainer>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="sales" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Revenue Trend Analysis</CardTitle>
                <CardDescription>Weekly revenue comparison and growth trends</CardDescription>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={400}>
                  <LineChart data={dailySalesData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="date" />
                    <YAxis />
                    <Tooltip formatter={(value) => [`$${value}`, 'Revenue']} />
                    <Line 
                      type="monotone" 
                      dataKey="revenue" 
                      stroke="#10B981" 
                      strokeWidth={3}
                      dot={{ fill: '#10B981', strokeWidth: 2, r: 4 }}
                    />
                  </LineChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="providers" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Provider Performance Ranking</CardTitle>
                <CardDescription>Top food service providers by revenue and orders</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {providerPerformance.map((provider, index) => (
                    <div key={index} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                      <div className="flex items-center gap-4">
                        <div className="w-10 h-10 bg-primary text-primary-foreground rounded-full flex items-center justify-center font-semibold">
                          {index + 1}
                        </div>
                        <div>
                          <h4>{provider.name}</h4>
                          <p className="text-muted-foreground">
                            {provider.orders} orders • ⭐ {provider.rating} rating
                          </p>
                        </div>
                      </div>
                      <div className="text-right space-y-2">
                        <div className="flex items-center gap-2">
                          <span className="font-semibold">${provider.revenue}</span>
                          <div className="flex items-center gap-1">
                            {provider.growth > 0 ? (
                              <TrendingUp className="w-4 h-4 text-green-600" />
                            ) : (
                              <TrendingDown className="w-4 h-4 text-red-600" />
                            )}
                            <span className={provider.growth > 0 ? 'text-green-600' : 'text-red-600'}>
                              {provider.growth > 0 ? '+' : ''}{provider.growth}%
                            </span>
                          </div>
                        </div>
                        <Progress value={(provider.revenue / 600) * 100} className="h-2 w-32" />
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="inventory" className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle>Low Stock Alerts</CardTitle>
                  <CardDescription>Items that need restocking attention</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    <div className="flex items-center justify-between p-3 bg-red-50 border border-red-200 rounded-lg">
                      <div>
                        <h4>Burger Buns</h4>
                        <p className="text-muted-foreground">Campus Café</p>
                      </div>
                      <Badge variant="destructive">Low Stock</Badge>
                    </div>
                    <div className="flex items-center justify-between p-3 bg-yellow-50 border border-yellow-200 rounded-lg">
                      <div>
                        <h4>Pizza Dough</h4>
                        <p className="text-muted-foreground">Pizza Corner</p>
                      </div>
                      <Badge className="bg-yellow-100 text-yellow-800">Medium Stock</Badge>
                    </div>
                    <div className="flex items-center justify-between p-3 bg-red-50 border border-red-200 rounded-lg">
                      <div>
                        <h4>Chicken Breast</h4>
                        <p className="text-muted-foreground">Healthy Bowls</p>
                      </div>
                      <Badge variant="destructive">Critical</Badge>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Top Selling Items</CardTitle>
                  <CardDescription>Most popular items across all providers</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    {[
                      { name: "Classic Burger", orders: 45, provider: "Campus Café" },
                      { name: "Margherita Pizza", orders: 38, provider: "Pizza Corner" },
                      { name: "Chicken Salad", orders: 32, provider: "Healthy Bowls" },
                      { name: "Fish & Chips", orders: 29, provider: "Student Canteen" },
                      { name: "Veggie Wrap", orders: 25, provider: "Healthy Bowls" },
                    ].map((item, index) => (
                      <div key={index} className="flex items-center justify-between p-3 bg-green-50 border border-green-200 rounded-lg">
                        <div>
                          <h4>{item.name}</h4>
                          <p className="text-muted-foreground">{item.provider}</p>
                        </div>
                        <Badge className="bg-green-100 text-green-800">
                          {item.orders} orders
                        </Badge>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}