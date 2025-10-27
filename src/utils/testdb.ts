import { createClient } from '@supabase/supabase-js';
import { projectId, publicAnonKey } from './supabase/info';

const supabase = createClient(`https://${projectId}.supabase.co`, publicAnonKey);

// Test the connection
async function testConnection() {
  try {
    console.log('Testing Supabase connection...');
    console.log('Project URL:', `https://${projectId}.supabase.co`);
    console.log('Anon Key:', publicAnonKey?.substring(0, 20) + '...');
    
    // Try to query the Supabase auth endpoint (this works even with no tables)
    const { data, error } = await supabase.auth.getSession();
    
    if (error) {
      console.error('❌ Connection failed:', error.message);
      return false;
    }
    
    console.log('✅ Connection successful!');
    console.log('Session data:', data);
    return true;
  } catch (err) {
    console.error('❌ Connection error:', err);
    return false;
  }
}

testConnection();