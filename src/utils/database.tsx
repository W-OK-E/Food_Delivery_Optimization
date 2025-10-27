import { createClient } from '@supabase/supabase-js';
import { projectId, publicAnonKey } from './supabase/info';

// Check if Supabase is configured
const isSupabaseConfigured = projectId && publicAnonKey && projectId !== 'YOUR_PROJECT_ID';

const supabase = isSupabaseConfigured 
  ? createClient(`https://${projectId}.supabase.co`, publicAnonKey)
  : null;

const BASE_URL = isSupabaseConfigured 
  ? `https://${projectId}.supabase.co/functions/v1/make-server-527817d3`
  : '';

// Get auth token for API calls
async function getAuthToken() {
  if (!supabase) 
  {
    console.log("Returning Null");
    return null;
  }
  console.log("We king");
  const { data: { user } } = await supabase.auth.getUser();
  console.log("Current user:", user);

  const { data: { session } } = await supabase.auth.getSession();
  console.log(session?.access_token)
  return session?.access_token;
}

// Generic API call function
async function apiCall(endpoint: string, options: RequestInit = {}) {
  if (!isSupabaseConfigured) {
    throw new Error('Supabase not configured. Please use Demo accounts or set up environment variables.');
  }

  const token = await getAuthToken();
  console.log("🔑 Calling endpoint:", endpoint);
  console.log("🔑 Token exists:", token ? "YES" : "NO");
  console.log("🔑 Token preview:", token?.substring(0, 30) + "...");


  const response = await fetch(`${BASE_URL}${endpoint}`, {
    ...options,
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${token || publicAnonKey}`, // Use anon key if no token
      ...options.headers,
    },
  });
  console.log("API Response Status:", response.status);
  if (!response.ok) {
    const error = await response.text();
    throw new Error(`API Error: ${response.status} - ${error}`);
  }

  return response.json();
}

// ==== AUTH FUNCTIONS ====

export async function signUp(userData: any) {
  try {
    if (!isSupabaseConfigured) {
      return { 
        success: false, 
        error: 'Database not configured. Please use Demo accounts to test the app, or set up Supabase to enable full authentication.' 
      };
    }
    console.log("User Data:", userData);
    const result = await apiCall('/auth/signup', {
      method: 'POST',
      body: JSON.stringify(userData),
    });
    return result;
  } catch (error: any) {
    console.error('Signup error:', error);
    return { 
      success: false, 
      error: error.message || 'Signup failed' 
    };
  }
}

export async function signIn(email: string, password: string) {
  try {
    if (!isSupabaseConfigured || !supabase) {
      throw new Error('Database not configured. Please use Demo accounts to test the app.');
    }
    console.log("email:", email);
    console.log("password:", password);
    const { data, error } = await supabase.auth.signInWithPassword({
      email,
      password,
    });
    console.log("SignIn Data:", data);
    console.log("SignIn Error:", error);
    if (error) throw error;
    await new Promise(resolve => setTimeout(resolve, 100));

    // OR explicitly get the session
    const { data: sessionData } = await supabase.auth.getSession();
    console.log("Session after sign in:", sessionData);


    // Get user profile from our database
    const profile = await getUserProfile();
    return { ...data, profile: profile.user };
  } catch (error: any) {
    console.error('Sign in error:', error);
    throw new Error(error.message || 'Sign in failed');
  }
}

export async function signOut() {
  try {
    const { error } = await supabase.auth.signOut();
    if (error) throw error;
  } catch (error) {
    console.error('Sign out error:', error);
    throw error;
  }
}

export async function getUserProfile() {
  try {
    const result = await apiCall('/auth/profile');
    return result;
  } catch (error) {
    console.error('Get profile error:', error);
    throw error;
  }
}

export async function getCurrentSession() {
  const { data: { session } } = await supabase.auth.getSession();
  return session;
}

// ==== MENU FUNCTIONS ====

export async function getMenuItems(providerId?: string) {
  try {
    const queryParam = providerId ? `?provider_id=${providerId}` : '';
    const result = await apiCall(`/menu${queryParam}`);
    return result.items;
  } catch (error) {
    console.error('Get menu items error:', error);
    throw error;
  }
}

export async function createMenuItem(itemData: any) {
  try {
    const result = await apiCall('/menu', {
      method: 'POST',
      body: JSON.stringify(itemData),
    });
    return result.item;
  } catch (error) {
    console.error('Create menu item error:', error);
    throw error;
  }
}

export async function updateMenuItem(itemId: string, updates: any) {
  try {
    const result = await apiCall(`/menu/${itemId}`, {
      method: 'PUT',
      body: JSON.stringify(updates),
    });
    return result.item;
  } catch (error) {
    console.error('Update menu item error:', error);
    throw error;
  }
}

// ==== CART FUNCTIONS ====

export async function getCart() {
  try {
    const result = await apiCall('/cart');
    return result.cart;
  } catch (error) {
    console.error('Get cart error:', error);
    throw error;
  }
}

export async function updateCart(cartData: any) {
  try {
    await apiCall('/cart', {
      method: 'POST',
      body: JSON.stringify(cartData),
    });
  } catch (error) {
    console.error('Update cart error:', error);
    throw error;
  }
}

export async function clearCart() {
  try {
    await apiCall('/cart', {
      method: 'DELETE',
    });
  } catch (error) {
    console.error('Clear cart error:', error);
    throw error;
  }
}

// ==== ORDER FUNCTIONS ====

export async function createOrder(orderData: any) {
  try {
    const result = await apiCall('/orders', {
      method: 'POST',
      body: JSON.stringify(orderData),
    });
    return result.order;
  } catch (error) {
    console.error('Create order error:', error);
    throw error;
  }
}

export async function getOrders() {
  try {
    const result = await apiCall('/orders');
    return result.orders;
  } catch (error) {
    console.error('Get orders error:', error);
    throw error;
  }
}

export async function updateOrderStatus(orderId: string, status: string) {
  try {
    const result = await apiCall(`/orders/${orderId}/status`, {
      method: 'PUT',
      body: JSON.stringify({ status }),
    });
    return result.order;
  } catch (error) {
    console.error('Update order status error:', error);
    throw error;
  }
}

// ==== PROVIDER FUNCTIONS ====

export async function getFoodProviders() {
  try {
    const result = await apiCall('/providers');
    return result.providers;
  } catch (error) {
    console.error('Get providers error:', error);
    throw error;
  }
}

export async function updateProviderStatus(providerId: string, status: string) {
  try {
    await apiCall(`/providers/${providerId}/status`, {
      method: 'PUT',
      body: JSON.stringify({ status }),
    });
  } catch (error) {
    console.error('Update provider status error:', error);
    throw error;
  }
}

// ==== ANALYTICS FUNCTIONS ====

export async function getSalesAnalytics() {
  try {
    const result = await apiCall('/analytics');
    return result.analytics;
  } catch (error) {
    console.error('Get analytics error:', error);
    throw error;
  }
}

// ==== UTILITY FUNCTIONS ====

export async function checkConnection() {
  try {
    if (!isSupabaseConfigured) {
      return false;
    }
    const response = await fetch(`${BASE_URL}/health`);
    return response.ok;
  } catch (error) {
    console.error('Connection check failed:', error);
    return false;
  }
}

// Check if database is configured
export function isDatabaseConfigured() {
  return isSupabaseConfigured;
}