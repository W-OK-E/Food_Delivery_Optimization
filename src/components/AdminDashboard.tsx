import { Button } from "./ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./ui/card";
import { Badge } from "./ui/badge";
import { Progress } from "./ui/progress";
import { BarChart3, Users, DollarSign, ShoppingBag, TrendingUp, User, Settings, Eye } from "lucide-react";
import { createClient } from 'npm:@supabase/supabase-js@2.39.3';

export const supabase = null;


interface AdminDashboardProps {
  userData: any;
  onNavigate: (screen: string) => void;
  onLogout: () => void;
}

export async function AdminDashboard({ userData, onNavigate, onLogout }: AdminDashboardProps) {
  const { data: systemStats } = await supabase
    .from('system_stats')
    .select('*')
    .order('date', { ascending: false })
    .limit(1)
    .single()

  const { data: topProviders } = await supabase
    .from('providers')
    .select('*')

  const { data: recentActivities } = await supabase
    .from('activities')
    .select('*')
    .order('id', { ascending: false })

  const getActivityIcon = (type: string) => {
    switch (type) {
      case 'order': return <ShoppingBag className="w-4 h-4" />;
      case 'provider': return <Users className="w-4 h-4" />;
      case 'system': return <Settings className="w-4 h-4" />;
      default: return <BarChart3 className="w-4 h-4" />;
    }
  };

  const getActivityColor = (status: string) => {
    switch (status) {
      case 'success': return 'text-green-600';
      case 'info': return 'text-blue-600';
      case 'warning': return 'text-orange-600';
      default: return 'text-gray-600';
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white shadow-sm p-4">
        <div className="flex items-center justify-between max-w-7xl mx-auto">
          <div>
            <h1>Admin Dashboard</h1>
            <p className="text-muted-foreground">Monitor and manage the entire food delivery system</p>
          </div>
          <div className="flex items-center gap-3">
            <Button variant="outline" onClick={() => onNavigate('sales-analytics')}>
              <BarChart3 className="w-4 h-4 mr-2" />
              View Analytics
            </Button>
            <Button variant="outline" onClick={onLogout}>
              <User className="w-4 h-4 mr-2" />
              Logout
            </Button>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto p-4 space-y-6">
        {/* Key Metrics */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center gap-3">
                <ShoppingBag className="w-8 h-8 text-blue-600" />
                <div>
                  <p className="text-muted-foreground">Total Orders</p>
                  <h3>{systemStats.totalOrders}</h3>
                  <p className="text-muted-foreground">{systemStats.ordersToday} today</p>
                </div>
              </div>
            </CardContent>
          </Card>
          
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center gap-3">
                <DollarSign className="w-8 h-8 text-green-600" />
                <div>
                  <p className="text-muted-foreground">Total Revenue</p>
                  <h3>${systemStats.totalRevenue.toLocaleString()}</h3>
                  <div className="flex items-center gap-1">
                    <TrendingUp className="w-3 h-3 text-green-600" />
                    <span className="text-green-600">+{systemStats.revenueGrowth}%</span>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
          
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center gap-3">
                <Users className="w-8 h-8 text-purple-600" />
                <div>
                  <p className="text-muted-foreground">Active Providers</p>
                  <h3>{systemStats.activeProviders}</h3>
                  <p className="text-muted-foreground">Food service providers</p>
                </div>
              </div>
            </CardContent>
          </Card>
          
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center gap-3">
                <User className="w-8 h-8 text-orange-600" />
                <div>
                  <p className="text-muted-foreground">Total Customers</p>
                  <h3>{systemStats.totalCustomers}</h3>
                  <p className="text-muted-foreground">Registered users</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Quick Actions */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <Card 
            className="cursor-pointer hover:shadow-md transition-shadow"
            onClick={() => onNavigate('sales-analytics')}
          >
            <CardContent className="p-6 text-center">
              <BarChart3 className="w-8 h-8 mx-auto mb-3 text-blue-600" />
              <h3>Sales Analytics</h3>
              <p className="text-muted-foreground">View detailed reports</p>
            </CardContent>
          </Card>
          
          <Card className="cursor-pointer hover:shadow-md transition-shadow"
          onClick={() => onNavigate('manage-providers')}
          >
            <CardContent className="p-6 text-center">
              <Users className="w-8 h-8 mx-auto mb-3 text-green-600" />
              <h3>Manage Providers</h3>
              <p className="text-muted-foreground">Approve and monitor</p>
            </CardContent>
          </Card>
          
          {/* <Card className="cursor-pointer hover:shadow-md transition-shadow">
            <CardContent className="p-6 text-center">
              <Settings className="w-8 h-8 mx-auto mb-3 text-purple-600" />
              <h3>System Settings</h3>
              <p className="text-muted-foreground">Configure platform</p>
            </CardContent>
          </Card>
          
          <Card className="cursor-pointer hover:shadow-md transition-shadow">
            <CardContent className="p-6 text-center">
              <Eye className="w-8 h-8 mx-auto mb-3 text-orange-600" />
              <h3>Monitor Orders</h3>
              <p className="text-muted-foreground">Real-time tracking</p>
            </CardContent>
          </Card> */}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Top Performing Providers */}
          <Card>
            <CardHeader>
              <CardTitle>Top Performing Providers</CardTitle>
              <CardDescription>Highest revenue generators this month</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {topProviders.map((provider, index) => (
                  <div key={index} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 bg-primary text-primary-foreground rounded-full flex items-center justify-center font-semibold">
                        {index + 1}
                      </div>
                      <div>
                        <h4>{provider.name}</h4>
                        <p className="text-muted-foreground">{provider.orders} orders • ⭐ {provider.rating}</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <span className="font-semibold">${provider.revenue}</span>
                      <div className="w-24">
                        <Progress value={(provider.revenue / 600) * 100} className="h-2" />
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Recent System Activity */}
          <Card>
            <CardHeader>
              <CardTitle>Recent Activity</CardTitle>
              <CardDescription>Latest system events and updates</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {recentActivities.map((activity, index) => (
                  <div key={index} className="flex items-start gap-3 p-3 bg-gray-50 rounded-lg">
                    <div className={`p-1 rounded-full ${getActivityColor(activity.status)}`}>
                      {getActivityIcon(activity.type)}
                    </div>
                    <div className="flex-1">
                      <p>{activity.message}</p>
                      <p className="text-muted-foreground">{activity.time}</p>
                    </div>
                  </div>
                ))}
              </div>
              <Button variant="outline" className="w-full mt-4">
                View All Activities
              </Button>
            </CardContent>
          </Card>
        </div>

        {/* System Health Overview */}
        <Card>
          <CardHeader>
            <CardTitle>System Health Overview</CardTitle>
            <CardDescription>Current status of platform components</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <span>Order Processing</span>
                  <Badge className="bg-green-100 text-green-800">Operational</Badge>
                </div>
                <Progress value={98} className="h-2" />
                <p className="text-muted-foreground">98% uptime</p>
              </div>
              
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <span>Payment System</span>
                  <Badge className="bg-green-100 text-green-800">Operational</Badge>
                </div>
                <Progress value={100} className="h-2" />
                <p className="text-muted-foreground">100% uptime</p>
              </div>
              
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <span>Notification Service</span>
                  <Badge className="bg-yellow-100 text-yellow-800">Maintenance</Badge>
                </div>
                <Progress value={85} className="h-2" />
                <p className="text-muted-foreground">Scheduled maintenance</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}