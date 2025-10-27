import { useState } from "react";
import { Button } from "./ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./ui/card";
import { Badge } from "./ui/badge";
import { Input } from "./ui/input";
import { ImageWithFallback } from "./figma/ImageWithFallback";
import { ArrowLeft, Search, Plus, Minus, Star, ShoppingCart } from "lucide-react";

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

interface BrowseMenuScreenProps {
  onNavigate: (screen: string) => void;
  cart: {[key: number]: number};
  updateCart: (itemId: number, change: number) => void;
  menuItems: MenuItem[];
}

export function BrowseMenuScreen({ onNavigate, cart, updateCart, menuItems }: BrowseMenuScreenProps) {
  const [searchTerm, setSearchTerm] = useState("");

  const categories = ["All", "Burgers", "Healthy", "Pizza", "Seafood", "Pasta"];

  const filteredItems = menuItems.filter(item => 
    item.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    item.category.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const totalItems = Object.values(cart).reduce((sum, count) => sum + count, 0);
  const totalPrice = Object.entries(cart).reduce((sum, [itemId, count]) => {
    const item = menuItems.find(i => i.id === parseInt(itemId));
    return sum + (item?.price || 0) * count;
  }, 0);

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white shadow-sm p-4">
        <div className="flex items-center justify-between max-w-6xl mx-auto">
          <div className="flex items-center gap-3">
            <Button variant="outline" onClick={() => onNavigate('customer-dashboard')}>
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back
            </Button>
            <div>
              <h1>Browse Menu</h1>
              <p className="text-muted-foreground">Choose your favorite food</p>
            </div>
          </div>
          {totalItems > 0 && (
            <Button 
              onClick={() => onNavigate('place-order')}
              className="bg-green-600 hover:bg-green-700"
            >
              <ShoppingCart className="w-4 h-4 mr-2" />
              Cart ({totalItems}) - ${totalPrice.toFixed(2)}
            </Button>
          )}
        </div>
      </div>

      <div className="max-w-6xl mx-auto p-4 space-y-6">
        {/* Search Bar */}
        <Card>
          <CardContent className="p-4">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4" />
              <Input
                placeholder="Search for food, restaurants, or categories..."
                className="pl-10"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
          </CardContent>
        </Card>

        {/* Categories */}
        <div className="flex gap-2 overflow-x-auto pb-2">
          {categories.map((category) => (
            <Badge 
              key={category} 
              variant="outline" 
              className="cursor-pointer hover:bg-primary hover:text-primary-foreground whitespace-nowrap"
            >
              {category}
            </Badge>
          ))}
        </div>

        {/* Menu Items */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredItems.map((item) => (
            <Card key={item.id} className="overflow-hidden">
              <div className="relative">
                <ImageWithFallback
                  src={item.image}
                  alt={item.name}
                  className="w-full h-48 object-cover"
                />
                <Badge className="absolute top-2 right-2">
                  {item.category}
                </Badge>
              </div>
              
              <CardHeader>
                <div className="flex items-start justify-between">
                  <div>
                    <CardTitle>{item.name}</CardTitle>
                    <CardDescription>{item.description}</CardDescription>
                  </div>
                  <div className="text-right">
                    <div className="flex items-center gap-1">
                      <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                      <span>{item.rating}</span>
                    </div>
                    <p className="text-muted-foreground">{item.time}</p>
                  </div>
                </div>
              </CardHeader>
              
              <CardContent>
                <div className="flex items-center justify-between">
                  <span className="text-xl font-semibold">${item.price}</span>
                  
                  {cart[item.id] > 0 ? (
                    <div className="flex items-center gap-3">
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => updateCart(item.id, -1)}
                      >
                        <Minus className="w-4 h-4" />
                      </Button>
                      <span>{cart[item.id]}</span>
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => updateCart(item.id, 1)}
                      >
                        <Plus className="w-4 h-4" />
                      </Button>
                    </div>
                  ) : (
                    <Button onClick={() => updateCart(item.id, 1)}>
                      <Plus className="w-4 h-4 mr-2" />
                      Add to Cart
                    </Button>
                  )}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {filteredItems.length === 0 && (
          <Card>
            <CardContent className="p-8 text-center">
              <Search className="w-16 h-16 mx-auto mb-4 text-muted-foreground" />
              <h3>No items found</h3>
              <p className="text-muted-foreground">Try searching for something else</p>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  );
}