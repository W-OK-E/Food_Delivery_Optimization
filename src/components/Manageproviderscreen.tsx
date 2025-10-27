import { useState } from "react";
import { Button } from "./ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./ui/card";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import { Textarea } from "./ui/textarea";
import { Switch } from "./ui/switch";
import { Badge } from "./ui/badge";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "./ui/dialog";
import { ImageWithFallback } from "./figma/ImageWithFallback";
import { ArrowLeft, Plus, Edit, Trash2, Star, DollarSign } from "lucide-react";

interface ManageProvidersScreenProps {
  onNavigate: (screen: string) => void;
}

export function ManageProvidersScreen({ onNavigate }: ManageProvidersScreenProps) {
  const [menuItems, setMenuItems] = useState([
    { 
      id: 1, 
      name: "Pingara", 
      lprice: 8.99,
      uprice: 11.99, 
      category: "Burgers", 
      description: "Juicy beef patty with fresh lettuce and tomato",
      available: true,
      image: "https://images.unsplash.com/photo-1567199955211-2648518a7730?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmb29kJTIwZGVsaXZlcnklMjBhcHB8ZW58MXx8fHwxNzU3Mjg5NjEyfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      rating: 4.5,
      orders: 24
    },
    { 
      id: 2, 
      name: "Shalas", 
      lprice: 7.50, 
      uprice: 9.50,
      category: "Healthy", 
      description: "Fresh grilled chicken with mixed greens",
      available: true,
      image: "https://images.unsplash.com/photo-1675647699232-76b8f533b006?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzdHVkZW50JTIwY2FmZXRlcmlhJTIwZm9vZHxlbnwxfHx8fDE3NTczOTI0NDF8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      rating: 4.3,
      orders: 18
    },
    { 
      id: 3, 
      name: "Dexter", 
      lprice: 12.99,
      uprice: 15.99, 
      category: "Pizza", 
      description: "Fresh mozzarella, tomato sauce, and basil",
      available: false,
      image: "https://images.unsplash.com/photo-1567199955211-2648518a7730?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmb29kJTIwZGVsaXZlcnklMjBhcHB8ZW58MXx8fHwxNzU3Mjg5NjEyfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      rating: 4.7,
      orders: 15
    },
  ]);

  const [editingItem, setEditingItem] = useState<any>(null);
  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false);

  const toggleAvailability = (itemId: number) => {
    setMenuItems(items => 
      items.map(item => 
        item.id === itemId ? { ...item, available: !item.available } : item
      )
    );
  };

  const deleteItem = (itemId: number) => {
    if (confirm("Are you sure you want to delete this menu item?")) {
      setMenuItems(items => items.filter(item => item.id !== itemId));
    }
  };

  const saveItem = (itemData: any) => {
    if (editingItem) {
      // Update existing item
      setMenuItems(items => 
        items.map(item => 
          item.id === editingItem.id ? { ...itemData, id: editingItem.id } : item
        )
      );
    } else {
      // Add new item
      const newItem = {
        ...itemData,
        id: Math.max(...menuItems.map(item => item.id)) + 1,
        rating: 0,
        orders: 0,
        available: true
      };
      setMenuItems(items => [...items, newItem]);
    }
    setEditingItem(null);
    setIsAddDialogOpen(false);
  };

  const ItemForm = ({ item, onSave, onCancel }: any) => {
    const [formData, setFormData] = useState(item || {
      name: '',
      lprice: '',
      uprice: '',
      category: '',
      description: '',
      image: ''
    });

    const handleSubmit = (e: React.FormEvent) => {
      e.preventDefault();
      onSave({
        ...formData,
        lprice: parseFloat(formData.lprice),
        uprice: parseFloat(formData.uprice)
      });
    };

    return (
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <Label htmlFor="name">Service Provider Name</Label>
          <Input
            id="name"
            value={formData.name}
            onChange={(e) => setFormData({...formData, name: e.target.value})}
            placeholder="Enter item name"
            required
          />
        </div>
        
        <div>
          <Label htmlFor="Lower_price_limit">Lower Price ($)</Label>
          <Input
            id="lprice"
            type="number"
            step="0.01"
            value={formData.lprice}
            onChange={(e) => setFormData({...formData, lprice: e.target.value})}
            placeholder="0.00"
            required
          />
        </div>

        <div>
          <Label htmlFor="Upper_price_limit">Upper Price ($)</Label>
          <Input
            id="uprice"
            type="number"
            step="0.01"
            value={formData.uprice}
            onChange={(e) => setFormData({...formData, uprice: e.target.value})}
            placeholder="0.00"
            required
          />
        </div>
        
        <div>
          <Label htmlFor="category">Category</Label>
          <Input
            id="category"
            value={formData.category}
            onChange={(e) => setFormData({...formData, category: e.target.value})}
            placeholder="e.g., Burgers, Salads, Pizza"
            required
          />
        </div>
        
        <div>
          <Label htmlFor="description">Description</Label>
          <Textarea
            id="description"
            value={formData.description}
            onChange={(e) => setFormData({...formData, description: e.target.value})}
            placeholder="Describe your delicious food item"
            required
          />
        </div>
        
        <div>
          <Label htmlFor="image">Image URL</Label>
          <Input
            id="image"
            value={formData.image}
            onChange={(e) => setFormData({...formData, image: e.target.value})}
            placeholder="https://example.com/image.jpg"
          />
        </div>
        
        <div className="flex gap-2">
          <Button type="submit" className="flex-1">
            {item ? 'Update Item' : 'Add Item'}
          </Button>
          <Button type="button" variant="outline" onClick={onCancel}>
            Cancel
          </Button>
        </div>
      </form>
    );
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white shadow-sm p-4">
        <div className="flex items-center justify-between max-w-6xl mx-auto">
          <div className="flex items-center gap-3">
            <Button variant="outline" onClick={() => onNavigate('admin-dashboard')}>
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back to Dashboard
            </Button>
            <div>
              <h1>Manage Service Providers</h1>
              <p className="text-muted-foreground">Add, edit, and manage your Service Providers</p>
            </div>
          </div>
          <Dialog open={isAddDialogOpen} onOpenChange={setIsAddDialogOpen}>
            <DialogTrigger asChild>
              <Button className="bg-green-600 hover:bg-green-700">
                <Plus className="w-4 h-4 mr-2" />
                Add New Service Provider
              </Button>
            </DialogTrigger>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>Add New service provider</DialogTitle>
                <DialogDescription>Get a new service provider onboard</DialogDescription>
              </DialogHeader>
              <ItemForm
                onSave={saveItem}
                onCancel={() => setIsAddDialogOpen(false)}
              />
            </DialogContent>
          </Dialog>
        </div>
      </div>

      <div className="max-w-6xl mx-auto p-4 space-y-6">
        {/* Menu Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center">
                  <span className="text-xl">🍽️</span>
                </div>
                <div>
                  <p className="text-muted-foreground">Total Restaurants</p>
                  <h3>{menuItems.length}</h3>
                </div>
              </div>
            </CardContent>
          </Card>
          
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center">
                  <span className="text-xl">✅</span>
                </div>
                <div>
                  <p className="text-muted-foreground">Available</p>
                  <h3>{menuItems.filter(item => item.available).length}</h3>
                </div>
              </div>
            </CardContent>
          </Card>
          
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-orange-100 rounded-full flex items-center justify-center">
                  <DollarSign className="w-5 h-5 text-orange-600" />
                </div>
                <div>
                  <p className="text-muted-foreground">Avg Price</p>
                  <h3>${(menuItems.reduce((sum, item) => sum + (item.lprice + item.uprice)/2, 0) / menuItems.length).toFixed(2)}</h3>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Menu Items Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {menuItems.map((item) => (
            <Card key={item.id} className={`overflow-hidden ${!item.available ? 'opacity-60' : ''}`}>
              <div className="relative">
                <ImageWithFallback
                  src={item.image}
                  alt={item.name}
                  className="w-full h-48 object-cover"
                />
                <div className="absolute top-2 right-2 flex gap-2">
                  <Badge variant={item.available ? "default" : "secondary"}>
                    {item.available ? "Available" : "Unavailable"}
                  </Badge>
                  <Badge variant="outline" className="bg-white">
                    {item.category}
                  </Badge>
                </div>
              </div>
              
              <CardHeader>
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <CardTitle>{item.name}</CardTitle>
                    <CardDescription className="mt-1">{item.description}</CardDescription>
                  </div>
                  <span className="text-xl font-semibold">${item.lprice} - ${item.uprice}</span>
                </div>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                    <span>{item.rating}</span>
                    <span className="text-muted-foreground">({item.orders} orders)</span>
                  </div>
                </div>
              </CardHeader>
              
              <CardContent className="space-y-3">
                {/* Availability Toggle */}
                <div className="flex items-center justify-between">
                  <Label htmlFor={`available-${item.id}`}>Available for orders</Label>
                  <Switch
                    id={`available-${item.id}`}
                    checked={item.available}
                    onCheckedChange={() => toggleAvailability(item.id)}
                  />
                </div>
                
                {/* Action Buttons */}
                <div className="flex gap-2">
                  <Dialog>
                    <DialogTrigger asChild>
                      <Button 
                        variant="outline" 
                        className="flex-1"
                        onClick={() => setEditingItem(item)}
                      >
                        <Edit className="w-4 h-4 mr-2" />
                        Edit
                      </Button>
                    </DialogTrigger>
                    <DialogContent>
                      <DialogHeader>
                        <DialogTitle>Edit Service Provider Details</DialogTitle>
                        <DialogDescription>Update the details of this Service Provider</DialogDescription>
                      </DialogHeader>
                      <ItemForm
                        item={editingItem}
                        onSave={saveItem}
                        onCancel={() => setEditingItem(null)}
                      />
                    </DialogContent>
                  </Dialog>
                  
                  <Button 
                    variant="outline" 
                    onClick={() => deleteItem(item.id)}
                    className="text-red-600 hover:text-red-700"
                  >
                    <Trash2 className="w-4 h-4" />
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {menuItems.length === 0 && (
          <Card>
            <CardContent className="p-8 text-center">
              <div className="w-16 h-16 mx-auto mb-4 bg-gray-100 rounded-full flex items-center justify-center">
                <span className="text-2xl">🍽️</span>
              </div>
              <h3>No Service Providers Yet</h3>
              <p className="text-muted-foreground mb-4">Start by adding your first Service Provider to the menu</p>
              <Button onClick={() => setIsAddDialogOpen(true)}>
                <Plus className="w-4 h-4 mr-2" />
                Add your first service provider
              </Button>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  );
}