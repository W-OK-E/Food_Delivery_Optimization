import { useState } from "react";
import { Button } from "./ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./ui/card";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import { Textarea } from "./ui/textarea";
import { RadioGroup, RadioGroupItem } from "./ui/radio-group";
import { Separator } from "./ui/separator";
import { ArrowLeft, CreditCard, Wallet, Plus, Minus, MapPin, Clock } from "lucide-react";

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

interface PlaceOrderScreenProps {
  onNavigate: (screen: string) => void;
  cart: {[key: number]: number};
  updateCart: (itemId: number, change: number) => void;
  clearCart: () => void;
  menuItems: MenuItem[];
}

export function PlaceOrderScreen({ onNavigate, cart, updateCart, clearCart, menuItems }: PlaceOrderScreenProps) {
  const [deliveryType, setDeliveryType] = useState("pickup");
  const [paymentMethod, setPaymentMethod] = useState("card");
  const [promoCode, setPromoCode] = useState("");

  // Convert cart to items with details
  const cartItems = Object.entries(cart)
    .filter(([itemId, quantity]) => quantity > 0)
    .map(([itemId, quantity]) => {
      const item = menuItems.find(i => i.id === parseInt(itemId));
      return {
        id: parseInt(itemId),
        name: item?.name || "Unknown Item",
        price: item?.price || 0,
        quantity: quantity
      };
    });

  const subtotal = cartItems.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  const deliveryFee = deliveryType === "delivery" ? 2.99 : 0;
  const tax = (subtotal + deliveryFee) * 0.08;
  const total = subtotal + deliveryFee + tax;

  const handlePlaceOrder = () => {
    if (cartItems.length === 0) {
      alert("Your cart is empty! Please add some items first.");
      return;
    }
    // Mock order placement
    alert("Order placed successfully! You'll be redirected to track your order.");
    clearCart(); // Clear the cart after successful order
    onNavigate('track-order');
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white shadow-sm p-4">
        <div className="flex items-center gap-3 max-w-4xl mx-auto">
          <Button variant="outline" onClick={() => onNavigate('browse-menu')}>
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to Menu
          </Button>
          <div>
            <h1>Place Your Order</h1>
            <p className="text-muted-foreground">Review and confirm your order</p>
          </div>
        </div>
      </div>

      <div className="max-w-4xl mx-auto p-4 grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Order Details */}
        <div className="lg:col-span-2 space-y-6">
          {/* Delivery Options */}
          <Card>
            <CardHeader>
              <CardTitle>Delivery Options</CardTitle>
              <CardDescription>How would you like to receive your order?</CardDescription>
            </CardHeader>
            <CardContent>
              <RadioGroup value={deliveryType} onValueChange={setDeliveryType}>
                <div className="flex items-center space-x-2 p-3 border rounded-lg">
                  <RadioGroupItem value="pickup" id="pickup" />
                  <Label htmlFor="pickup" className="flex-1 cursor-pointer">
                    <div className="flex items-center gap-3">
                      <MapPin className="w-5 h-5 text-blue-600" />
                      <div>
                        <h4>Pickup</h4>
                        <p className="text-muted-foreground">Ready in 15-20 minutes</p>
                      </div>
                    </div>
                  </Label>
                  <span className="font-semibold">Free</span>
                </div>
                
                <div className="flex items-center space-x-2 p-3 border rounded-lg">
                  <RadioGroupItem value="delivery" id="delivery" />
                  <Label htmlFor="delivery" className="flex-1 cursor-pointer">
                    <div className="flex items-center gap-3">
                      <Clock className="w-5 h-5 text-green-600" />
                      <div>
                        <h4>Delivery</h4>
                        <p className="text-muted-foreground">Delivered in 25-30 minutes</p>
                      </div>
                    </div>
                  </Label>
                  <span className="font-semibold">$2.99</span>
                </div>
              </RadioGroup>
            </CardContent>
          </Card>

          {/* Delivery Address (only shown if delivery is selected) */}
          {deliveryType === "delivery" && (
            <Card>
              <CardHeader>
                <CardTitle>Delivery Address</CardTitle>
                <CardDescription>Where should we deliver your food?</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <Label htmlFor="address">Street Address</Label>
                  <Input 
                    id="address" 
                    placeholder="123 University Ave"
                    className="mt-1"
                  />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="room">Room/Apt</Label>
                    <Input 
                      id="room" 
                      placeholder="Room 205"
                      className="mt-1"
                    />
                  </div>
                  <div>
                    <Label htmlFor="building">Building</Label>
                    <Input 
                      id="building" 
                      placeholder="North Hall"
                      className="mt-1"
                    />
                  </div>
                </div>
                <div>
                  <Label htmlFor="instructions">Delivery Instructions</Label>
                  <Textarea 
                    id="instructions" 
                    placeholder="Any special delivery instructions..."
                    className="mt-1"
                  />
                </div>
              </CardContent>
            </Card>
          )}

          {/* Payment Method */}
          <Card>
            <CardHeader>
              <CardTitle>Payment Method</CardTitle>
              <CardDescription>How would you like to pay?</CardDescription>
            </CardHeader>
            <CardContent>
              <RadioGroup value={paymentMethod} onValueChange={setPaymentMethod}>
                <div className="flex items-center space-x-2 p-3 border rounded-lg">
                  <RadioGroupItem value="card" id="card" />
                  <Label htmlFor="card" className="flex-1 cursor-pointer">
                    <div className="flex items-center gap-3">
                      <CreditCard className="w-5 h-5 text-blue-600" />
                      <div>
                        <h4>Credit/Debit Card</h4>
                        <p className="text-muted-foreground">Visa, MasterCard, American Express</p>
                      </div>
                    </div>
                  </Label>
                </div>
                
                <div className="flex items-center space-x-2 p-3 border rounded-lg">
                  <RadioGroupItem value="campus" id="campus" />
                  <Label htmlFor="campus" className="flex-1 cursor-pointer">
                    <div className="flex items-center gap-3">
                      <Wallet className="w-5 h-5 text-green-600" />
                      <div>
                        <h4>Campus Card</h4>
                        <p className="text-muted-foreground">Use your student meal plan</p>
                      </div>
                    </div>
                  </Label>
                </div>
              </RadioGroup>

              {paymentMethod === "card" && (
                <div className="mt-4 space-y-4">
                  <div>
                    <Label htmlFor="cardNumber">Card Number</Label>
                    <Input 
                      id="cardNumber" 
                      placeholder="1234 5678 9012 3456"
                      className="mt-1"
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="expiry">Expiry Date</Label>
                      <Input 
                        id="expiry" 
                        placeholder="MM/YY"
                        className="mt-1"
                      />
                    </div>
                    <div>
                      <Label htmlFor="cvv">CVV</Label>
                      <Input 
                        id="cvv" 
                        placeholder="123"
                        className="mt-1"
                      />
                    </div>
                  </div>
                </div>
              )}
            </CardContent>
          </Card>
        </div>

        {/* Order Summary */}
        <div className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Order Summary</CardTitle>
              <CardDescription>From Campus Café</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              {/* Cart Items */}
              <div className="space-y-3">
                {cartItems.length === 0 ? (
                  <div className="text-center py-8">
                    <p className="text-muted-foreground">Your cart is empty</p>
                    <Button 
                      variant="outline" 
                      onClick={() => onNavigate('browse-menu')}
                      className="mt-2"
                    >
                      Browse Menu
                    </Button>
                  </div>
                ) : (
                  cartItems.map((item) => (
                    <div key={item.id} className="flex justify-between items-center">
                      <div className="flex-1">
                        <h4>{item.name}</h4>
                        <div className="flex items-center gap-2 mt-1">
                          <Button 
                            variant="outline" 
                            size="sm"
                            onClick={() => updateCart(item.id, -1)}
                          >
                            <Minus className="w-3 h-3" />
                          </Button>
                          <span>{item.quantity}</span>
                          <Button 
                            variant="outline" 
                            size="sm"
                            onClick={() => updateCart(item.id, 1)}
                          >
                            <Plus className="w-3 h-3" />
                          </Button>
                        </div>
                      </div>
                      <span>${(item.price * item.quantity).toFixed(2)}</span>
                    </div>
                  ))
                )}
              </div>

              {cartItems.length > 0 && (
                <>
                  <Separator />

                  {/* Promo Code */}
                  <div className="space-y-2">
                    <Label htmlFor="promo">Promo Code</Label>
                    <div className="flex gap-2">
                      <Input 
                        id="promo"
                        placeholder="Enter code"
                        value={promoCode}
                        onChange={(e) => setPromoCode(e.target.value)}
                      />
                      <Button variant="outline">Apply</Button>
                    </div>
                  </div>

                  <Separator />

                  {/* Order Totals */}
                  <div className="space-y-2">
                    <div className="flex justify-between">
                      <span>Subtotal</span>
                      <span>${subtotal.toFixed(2)}</span>
                    </div>
                    {deliveryFee > 0 && (
                      <div className="flex justify-between">
                        <span>Delivery Fee</span>
                        <span>${deliveryFee.toFixed(2)}</span>
                      </div>
                    )}
                    <div className="flex justify-between">
                      <span>Tax</span>
                      <span>${tax.toFixed(2)}</span>
                    </div>
                    <Separator />
                    <div className="flex justify-between font-semibold text-lg">
                      <span>Total</span>
                      <span>${total.toFixed(2)}</span>
                    </div>
                  </div>
                </>
              )}

              <Button 
                className="w-full bg-green-600 hover:bg-green-700 mt-4"
                onClick={handlePlaceOrder}
                disabled={cartItems.length === 0}
              >
                {cartItems.length === 0 ? "Add Items to Cart" : `Place Order - $${total.toFixed(2)}`}
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}