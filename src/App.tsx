import { useState } from "react";
import { LoginScreen } from "./components/LoginScreen";
import { CustomerDashboard } from "./components/CustomerDashboard";
import { BrowseMenuScreen } from "./components/BrowseMenuScreen";
import { PlaceOrderScreen } from "./components/PlaceOrderScreen";
import { OrderTrackingScreen } from "./components/OrderTrackingScreen";
import { ServiceProviderDashboard } from "./components/ServiceProviderDashboard";
import { ManageOrdersScreen } from "./components/ManageOrdersScreen";
import { ManageMenuScreen } from "./components/ManageMenuScreen";
import { AdminDashboard } from "./components/AdminDashboard";
import { SalesAnalyticsScreen } from "./components/SalesAnalyticsScreen";
import { WireframeViewer } from "./components/WireframeViewer";
import { ManageProvidersScreen } from "./components/Manageproviderscreen";
import { Button } from "./components/ui/button";

// Shared menu items data
const menuItems = [
  { id: 1, name: "Classic Burger", price: 8.99, category: "Burgers", rating: 4.5, time: "15 min", image: "https://images.unsplash.com/photo-1567199955211-2648518a7730?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmb29kJTIwZGVsaXZlcnklMjBhcHB8ZW58MXx8fHwxNzU3Mjg5NjEyfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral", description: "Juicy beef patty with fresh lettuce and tomato" },
  { id: 2, name: "Chicken Salad", price: 7.50, category: "Healthy", rating: 4.3, time: "10 min", image: "https://images.unsplash.com/photo-1675647699232-76b8f533b006?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzdHVkZW50JTIwY2FmZXRlcmlhJTIwZm9vZHxlbnwxfHx8fDE3NTczOTI0NDF8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral", description: "Fresh grilled chicken with mixed greens" },
  { id: 3, name: "Margherita Pizza", price: 12.99, category: "Pizza", rating: 4.7, time: "20 min", image: "https://images.unsplash.com/photo-1567199955211-2648518a7730?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmb29kJTIwZGVsaXZlcnklMjBhcHB8ZW58MXx8fHwxNzU3Mjg5NjEyfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral", description: "Fresh mozzarella, tomato sauce, and basil" },
  { id: 4, name: "Fish & Chips", price: 9.99, category: "Seafood", rating: 4.1, time: "18 min", image: "https://images.unsplash.com/photo-1675647699232-76b8f533b006?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzdHVkZW50JTIwY2FmZXRlcmlhJTIwZm9vZHxlbnwxfHx8fDE3NTczOTI0NDF8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral", description: "Crispy battered fish with golden fries" },
  { id: 5, name: "Veggie Wrap", price: 6.99, category: "Healthy", rating: 4.4, time: "12 min", image: "https://images.unsplash.com/photo-1567199955211-2648518a7730?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmb29kJTIwZGVsaXZlcnklMjBhcHB8ZW58MXx8fHwxNzU3Mjg5NjEyfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral", description: "Fresh vegetables wrapped in soft tortilla" },
  { id: 6, name: "Pasta Carbonara", price: 11.50, category: "Pasta", rating: 4.6, time: "22 min", image: "https://images.unsplash.com/photo-1675647699232-76b8f533b006?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzdHVkZW50JTIwY2FmZXRlcmlhJTIwZm9vZHxlbnwxfHx8fDE3NTczOTI0NDF8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral", description: "Creamy pasta with bacon and parmesan" },
];

export default function App() {
  const [currentScreen, setCurrentScreen] = useState("login");
  const [currentUser, setCurrentUser] = useState<any>(null);
  const [showWireframes, setShowWireframes] = useState(false);
  
  // Shared cart state
  const [cart, setCart] = useState<{[key: number]: number}>({});

  // Cart management functions
  const updateCart = (itemId: number, change: number) => {
    setCart(prev => ({
      ...prev,
      [itemId]: Math.max(0, (prev[itemId] || 0) + change)
    }));
  };

  const clearCart = () => {
    setCart({});
  };

  const handleLogin = (userType: string, userData: any) => {
    setCurrentUser({ ...userData, type: userType });
    
    // Navigate to appropriate dashboard based on user type
    switch (userType) {
      case 'customer':
        setCurrentScreen('customer-dashboard');
        break;
      case 'provider':
        setCurrentScreen('provider-dashboard');
        break;
      case 'admin':
        setCurrentScreen('admin-dashboard');
        break;
      default:
        setCurrentScreen('customer-dashboard');
    }
  };

  const handleLogout = () => {
    setCurrentUser(null);
    setCurrentScreen("login");
  };

  const handleNavigate = (screen: string) => {
    setCurrentScreen(screen);
  };

  const renderScreen = () => {
    if (showWireframes) {
      return <WireframeViewer onBack={() => setShowWireframes(false)} />;
    }

    switch (currentScreen) {
      case "login":
        return <LoginScreen onLogin={handleLogin} />;
      
      case "customer-dashboard":
        return (
          <CustomerDashboard
            userData={currentUser}
            onNavigate={handleNavigate}
            onLogout={handleLogout}
            cart={cart}
            menuItems={menuItems}
          />
        );
      
      case "browse-menu":
        return (
          <BrowseMenuScreen 
            onNavigate={handleNavigate}
            cart={cart}
            updateCart={updateCart}
            menuItems={menuItems}
          />
        );
      
      case "place-order":
        return (
          <PlaceOrderScreen 
            onNavigate={handleNavigate}
            cart={cart}
            updateCart={updateCart}
            clearCart={clearCart}
            menuItems={menuItems}
          />
        );
      
      case "track-order":
        return <OrderTrackingScreen onNavigate={handleNavigate} />;
      
      case "provider-dashboard":
        return (
          <ServiceProviderDashboard
            userData={currentUser}
            onNavigate={handleNavigate}
            onLogout={handleLogout}
          />
        );
      
      case "manage-orders":
        return <ManageOrdersScreen onNavigate={handleNavigate} />;
      
      case "manage-menu":
        return <ManageMenuScreen onNavigate={handleNavigate} />;
      
      case "admin-dashboard":
        return (
          <AdminDashboard
            userData={currentUser}
            onNavigate={handleNavigate}
            onLogout={handleLogout}
          />
        );
      
      case "sales-analytics":
        return <SalesAnalyticsScreen onNavigate={handleNavigate} />;
      
      case "manage-providers":
        return <ManageProvidersScreen onNavigate={handleNavigate} />;
      default:
        return <LoginScreen onLogin={handleLogin} />;
    }
  };

  return (
    <div className="min-h-screen relative">
      {renderScreen()}
      
      {/* Wireframe Toggle Button */}
      {/* TODO: Remove this when deploying */}
      {!showWireframes && (
        <Button
          onClick={() => setShowWireframes(true)}
          className="fixed bottom-4 right-4 bg-purple-600 hover:bg-purple-700 z-50"
        >
          📐 View Wireframes
        </Button>
      )}
    </div>
  );
}