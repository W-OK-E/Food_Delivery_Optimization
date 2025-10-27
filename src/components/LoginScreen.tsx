import { useState } from "react";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "./ui/tabs";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./ui/select";
import { Alert, AlertDescription } from "./ui/alert";
import { signIn, signUp, checkConnection, isDatabaseConfigured } from "../../supabase/functions/make-server-527817d3/index";
import { DatabaseTest } from "./DatabaseTest";

interface LoginScreenProps {
  onLogin: (userType: string, userData: any) => void;
}

export function LoginScreen({ onLogin }: LoginScreenProps) {
  // Login state
  const [loginEmail, setLoginEmail] = useState('');
  const [loginPassword, setLoginPassword] = useState('');
  const [loginUserType, setLoginUserType] = useState('');
  
  // Register state
  const [regName, setRegName] = useState('');
  const [regEmail, setRegEmail] = useState('');
  const [regPassword, setRegPassword] = useState('');
  const [regUserType, setRegUserType] = useState('');
  const [regPhone, setRegPhone] = useState('');
  const [regRestaurantName, setRegRestaurantName] = useState('');
  
  // UI state
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [showTest, setShowTest] = useState(false);
  const [dbConfigured, setDbConfigured] = useState(false);

  // Check database configuration on mount
  useState(() => {
    setDbConfigured(isDatabaseConfigured());
  });

  const handleLogin = async () => {
    if (!loginEmail || !loginPassword || !loginUserType) {
      setError('Please fill in all fields');
      return;
    }

    setLoading(true);
    setError('');
    
    try {
      const result = await signIn(loginEmail, loginPassword);
      
      if (result.profile) {
        // Check if user type matches selected type
        if (result.profile.user_type !== loginUserType) {
          setError(`This account is registered as a ${result.profile.user_type}, not ${loginUserType}`);
          setLoading(false);
          return;
        }
        
        onLogin(result.profile.user_type, result.profile);
      } else {
        setError('Invalid email or password');
      }
    } catch (err: any) {
      const errorMsg = err.message || 'Login failed';
      setError(errorMsg);
      
      // If database not configured, suggest demo accounts
      if (!dbConfigured || errorMsg.includes('not configured')) {
        setError('Database not set up. Please use the Demo account buttons below to test the app!');
      }
    }
    
    setLoading(false);
  };

  const handleRegister = async () => {
    if (!regName || !regEmail || !regPassword || !regUserType) {
      setError('Please fill in all required fields');
      return;
    }

    if (regUserType === 'provider' && !regRestaurantName) {
      setError('Restaurant name is required for food providers');
      return;
    }

    setLoading(true);
    setError('');
    setSuccess('');
    
    try {
      const userData = {
        name: regName,
        email: regEmail,
        password: regPassword,
        user_type: regUserType,
        phone: regPhone,
        ...(regUserType === 'provider' && { restaurant_name: regRestaurantName })
      };

      const result = await signUp(userData);
      
      if (result.success) {
        setSuccess('Account created successfully! You can now login.');
        // Clear form
        setRegName('');
        setRegEmail('');
        setRegPassword('');
        setRegUserType('');
        setRegPhone('');
        setRegRestaurantName('');
      } else {
        const errorMsg = result.error || 'Registration failed';
        setError(errorMsg);
        
        // If database not configured, suggest demo accounts
        if (!dbConfigured || errorMsg.includes('not configured')) {
          setError('Database not set up. Please use the Demo account buttons to test the app!');
        }
      }
    } catch (err: any) {
      setError(err.message || 'Registration failed');
    }
    
    setLoading(false);
  };

  // Quick demo login function (for testing)
  const handleDemoLogin = (userType: string) => {
    const userData = {
      id: `demo_${userType}`,
      name: userType === 'customer' ? 'Demo Student' : userType === 'provider' ? 'Demo Restaurant' : 'Demo Admin',
      email: `demo_${userType}@test.com`,
      user_type: userType,
      type: userType // for backward compatibility
    };
    onLogin(userType, userData);
  };

  if (showTest) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center p-4">
        <div className="space-y-4">
          <Button 
            onClick={() => setShowTest(false)}
            variant="outline"
            className="mb-4"
          >
            ← Back to Login
          </Button>
          <DatabaseTest />
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center p-4">
      <Card className="w-full max-w-md">
        <CardHeader className="text-center">
          <CardTitle>Simplified Recommendations and Food Delivery</CardTitle>
          <CardDescription>Simple, Fast, Delicious</CardDescription>
          <Alert className="mt-4">
            <AlertDescription>
              {!dbConfigured ? (
                <>
                  <strong>⚡ Testing Mode:</strong> Database not configured. Use Demo accounts below to explore the app!
                </>
              ) : (
                <>
                  <strong>✅ Supabase Connected!</strong> Click "🔧 Test Database" to verify backend deployment.
                </>
              )}
            </AlertDescription>
          </Alert>
          <Button 
            onClick={() => setShowTest(true)}
            variant="ghost"
            size="sm"
            className="mt-2"
          >
            🔧 Test Database
          </Button>
        </CardHeader>
        <CardContent>
          <Tabs defaultValue="login" className="space-y-4">
            <TabsList className="grid w-full grid-cols-2">
              <TabsTrigger value="login">Login</TabsTrigger>
              <TabsTrigger value="register">Register</TabsTrigger>
            </TabsList>
            
            <TabsContent value="login" className="space-y-4">
              {error && (
                <Alert variant="destructive">
                  <AlertDescription>{error}</AlertDescription>
                </Alert>
              )}
              
              <div className="space-y-3">
                <div>
                  <Label htmlFor="email">Email</Label>
                  <Input 
                    id="email" 
                    type="email" 
                    placeholder="your.email@university.edu"
                    className="mt-1"
                    value={loginEmail}
                    onChange={(e) => setLoginEmail(e.target.value)}
                  />
                </div>
                <div>
                  <Label htmlFor="password">Password</Label>
                  <Input 
                    id="password" 
                    type="password" 
                    placeholder="Enter your password"
                    className="mt-1"
                    value={loginPassword}
                    onChange={(e) => setLoginPassword(e.target.value)}
                  />
                </div>
                <div>
                  <Label htmlFor="userType">I am a:</Label>
                  <Select value={loginUserType} onValueChange={setLoginUserType}>
                    <SelectTrigger className="mt-1">
                      <SelectValue placeholder="Select your role" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="customer">Student/Customer</SelectItem>
                      <SelectItem value="provider">Food Service Provider</SelectItem>
                      <SelectItem value="admin">Administrator</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
              
              <div className="space-y-2">
                {dbConfigured && (
                  <Button 
                    onClick={handleLogin}
                    disabled={loading}
                    className="w-full bg-blue-600 hover:bg-blue-700"
                  >
                    {loading ? 'Logging in...' : 'Login'}
                  </Button>
                )}
                
                <div className="text-center text-sm text-muted-foreground">
                  {dbConfigured ? 'Or try demo accounts:' : 'Try demo accounts to explore:'}
                </div>
                
                <div className="grid grid-cols-3 gap-2">
                  <Button 
                    onClick={() => handleDemoLogin('customer')} 
                    variant={dbConfigured ? "outline" : "default"}
                    size="sm"
                    className={!dbConfigured ? "bg-green-600 hover:bg-green-700" : ""}
                  >
                    Demo Student
                  </Button>
                  <Button 
                    onClick={() => handleDemoLogin('provider')} 
                    variant={dbConfigured ? "outline" : "default"}
                    size="sm"
                    className={!dbConfigured ? "bg-green-600 hover:bg-green-700" : ""}
                  >
                    Demo Restaurant
                  </Button>
                  <Button 
                    onClick={() => handleDemoLogin('admin')} 
                    variant={dbConfigured ? "outline" : "default"}
                    size="sm"
                    className={!dbConfigured ? "bg-green-600 hover:bg-green-700" : ""}
                  >
                    Demo Admin
                  </Button>
                </div>
              </div>
            </TabsContent>
            
            <TabsContent value="register" className="space-y-4">
              {error && (
                <Alert variant="destructive">
                  <AlertDescription>{error}</AlertDescription>
                </Alert>
              )}
              {success && (
                <Alert>
                  <AlertDescription>{success}</AlertDescription>
                </Alert>
              )}
              
              <div className="space-y-3">
                <div>
                  <Label htmlFor="name">Full Name</Label>
                  <Input 
                    id="name" 
                    placeholder="Enter your full name"
                    className="mt-1"
                    value={regName}
                    onChange={(e) => setRegName(e.target.value)}
                  />
                </div>
                <div>
                  <Label htmlFor="regEmail">Email</Label>
                  <Input 
                    id="regEmail" 
                    type="email" 
                    placeholder="your.email@university.edu"
                    className="mt-1"
                    value={regEmail}
                    onChange={(e) => setRegEmail(e.target.value)}
                  />
                </div>
                <div>
                  <Label htmlFor="regPassword">Password</Label>
                  <Input 
                    id="regPassword" 
                    type="password" 
                    placeholder="Create a password"
                    className="mt-1"
                    value={regPassword}
                    onChange={(e) => setRegPassword(e.target.value)}
                  />
                </div>
                <div>
                  <Label htmlFor="regPhone">Phone (Optional)</Label>
                  <Input 
                    id="regPhone" 
                    type="tel" 
                    placeholder="Your phone number"
                    className="mt-1"
                    value={regPhone}
                    onChange={(e) => setRegPhone(e.target.value)}
                  />
                </div>
                <div>
                  <Label htmlFor="regUserType">I want to register as:</Label>
                  <Select value={regUserType} onValueChange={setRegUserType}>
                    <SelectTrigger className="mt-1">
                      <SelectValue placeholder="Select your role" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="customer">Student/Customer</SelectItem>
                      <SelectItem value="provider">Food Service Provider</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                {regUserType === 'provider' && (
                  <div>
                    <Label htmlFor="regRestaurantName">Restaurant Name</Label>
                    <Input 
                      id="regRestaurantName" 
                      placeholder="Your restaurant/business name"
                      className="mt-1"
                      value={regRestaurantName}
                      onChange={(e) => setRegRestaurantName(e.target.value)}
                    />
                  </div>
                )}
              </div>
              
              {dbConfigured ? (
                <Button 
                  onClick={handleRegister}
                  disabled={loading}
                  className="w-full bg-green-600 hover:bg-green-700"
                >
                  {loading ? 'Creating Account...' : 'Create Account'}
                </Button>
              ) : (
                <Alert>
                  <AlertDescription>
                    Registration requires database setup. Use Demo accounts to test the app!
                  </AlertDescription>
                </Alert>
              )}
            </TabsContent>
          </Tabs>
        </CardContent>
      </Card>
    </div>
  );
}