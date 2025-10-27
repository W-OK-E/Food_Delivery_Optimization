import { useState, useEffect } from 'react';
import { Button } from './ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from './ui/card';
import { Alert, AlertDescription } from './ui/alert';
import { Badge } from './ui/badge';
import { createClient } from '@supabase/supabase-js';
import { projectId, publicAnonKey } from '../utils/supabase/info';

export function DatabaseTest() {
  const [diagnostics, setDiagnostics] = useState<any>({});
  const [status, setStatus] = useState('');
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    runDiagnostics();
  }, []);

  const runDiagnostics = () => {
    const results: any = {};

    // Check environment variables
    results.envVarsSet = {
      VITE_SUPABASE_URL: !!import.meta.env.VITE_SUPABASE_URL,
      VITE_SUPABASE_ANON_KEY: !!import.meta.env.VITE_SUPABASE_ANON_KEY,
    };

    // Check info.tsx values
    results.infoValues = {
      projectId: projectId || 'NOT SET',
      publicAnonKey: publicAnonKey ? `${publicAnonKey.substring(0, 20)}...` : 'NOT SET',
      isConfigured: projectId !== 'YOUR_PROJECT_ID' && !!publicAnonKey,
    };

    // Construct URLs
    results.urls = {
      supabaseUrl: projectId ? `https://${projectId}.supabase.co` : 'NOT CONFIGURED',
      edgeFunctionUrl: projectId ? `https://${projectId}.supabase.co/functions/v1/make-server-527817d3` : 'NOT CONFIGURED',
    };

    setDiagnostics(results);
  };

  const testSupabaseAuth = async () => {
    setLoading(true);
    setStatus('Testing Supabase Auth...');
    
    try {
      if (!diagnostics.infoValues?.isConfigured) {
        setStatus('❌ Cannot test - Supabase not configured. Please set up environment variables first.');
        setLoading(false);
        return;
      }

      const supabase = createClient(
        `https://${projectId}.supabase.co`,
        publicAnonKey
      );

      // Try to get session (should work even if no user is logged in)
      const { data, error } = await supabase.auth.getSession();
      
      if (error) {
        setStatus(`❌ Supabase Auth Error: ${error.message}`);
      } else {
        setStatus(`✅ Supabase Auth is working! ${data.session ? 'User logged in' : 'No active session (this is OK)'}`);
      }
    } catch (error: any) {
      setStatus(`❌ Auth test error: ${error.message}`);
    }
    
    setLoading(false);
  };

  const testEdgeFunctionHealth = async () => {
    setLoading(true);
    setStatus('Testing Edge Function...');
    
    try {
      if (!diagnostics.infoValues?.isConfigured) {
        setStatus('❌ Cannot test - Supabase not configured.');
        setLoading(false);
        return;
      }

      const healthUrl = `https://${projectId}.supabase.co/functions/v1/make-server-527817d3/health`;
      setStatus(`Testing: ${healthUrl}\n\nWaiting for response...`);
      
      const response = await fetch(healthUrl);
      
      if (response.ok) {
        const data = await response.json();
        setStatus(`✅ Edge Function is deployed and responding!\n\nResponse: ${JSON.stringify(data, null, 2)}`);
      } else {
        setStatus(`⚠️ Edge Function returned status ${response.status}\n\nThis means the function exists but returned an error.\nCheck Supabase logs for details.`);
      }
    } catch (error: any) {
      if (error.message.includes('Failed to fetch') || error.message.includes('NetworkError')) {
        setStatus(`❌ Edge Function NOT DEPLOYED\n\nThe function doesn't exist at:\n${`https://${projectId}.supabase.co/functions/v1/make-server-527817d3/health`}\n\nTo deploy it, run:\nsupabase functions deploy make-server-527817d3\n\nSee SETUP.md for detailed instructions.`);
      } else {
        setStatus(`❌ Edge Function error: ${error.message}\n\nURL tested: ${`https://${projectId}.supabase.co/functions/v1/make-server-527817d3/health`}`);
      }
    }
    
    setLoading(false);
  };

  const getStatusBadge = (value: boolean) => {
    return value ? (
      <Badge className="bg-green-600">✓ Set</Badge>
    ) : (
      <Badge variant="destructive">✗ Not Set</Badge>
    );
  };

  return (
    <Card className="w-full max-w-2xl mx-auto">
      <CardHeader>
        <CardTitle>Database Diagnostics</CardTitle>
        <CardDescription>
          Check your Supabase configuration status
          <br />
          <span className="text-xs">See <code>DATABASE_STATUS.md</code> and <code>CONNECTIVITY_EXPLAINED.md</code> for help</span>
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        
        {/* Configuration Status */}
        <div className="space-y-3">
          <h3 className="font-medium">1. Environment Variables</h3>
          <div className="space-y-2 pl-4">
            <div className="flex justify-between items-center">
              <span className="text-sm">VITE_SUPABASE_URL</span>
              {getStatusBadge(diagnostics.envVarsSet?.VITE_SUPABASE_URL)}
            </div>
            <div className="flex justify-between items-center">
              <span className="text-sm">VITE_SUPABASE_ANON_KEY</span>
              {getStatusBadge(diagnostics.envVarsSet?.VITE_SUPABASE_ANON_KEY)}
            </div>
          </div>
        </div>

        <div className="space-y-3">
          <h3 className="font-medium">2. Configuration Values</h3>
          <div className="space-y-2 pl-4 text-sm">
            <div>
              <span className="text-muted-foreground">Project ID: </span>
              <code className="bg-muted px-2 py-1 rounded">{diagnostics.infoValues?.projectId}</code>
            </div>
            <div>
              <span className="text-muted-foreground">Anon Key: </span>
              <code className="bg-muted px-2 py-1 rounded text-xs">{diagnostics.infoValues?.publicAnonKey}</code>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-muted-foreground">Status: </span>
              {diagnostics.infoValues?.isConfigured ? (
                <Badge className="bg-green-600">✓ Configured</Badge>
              ) : (
                <Badge variant="destructive">✗ Not Configured</Badge>
              )}
            </div>
          </div>
        </div>

        <div className="space-y-3">
          <h3 className="font-medium">3. Generated URLs</h3>
          <div className="space-y-2 pl-4 text-sm">
            <div>
              <span className="text-muted-foreground">Supabase URL: </span>
              <code className="bg-muted px-2 py-1 rounded text-xs break-all">{diagnostics.urls?.supabaseUrl}</code>
            </div>
            <div>
              <span className="text-muted-foreground">Edge Function: </span>
              <code className="bg-muted px-2 py-1 rounded text-xs break-all">{diagnostics.urls?.edgeFunctionUrl}</code>
            </div>
          </div>
        </div>

        {/* Test Results */}
        {status && (
          <Alert>
            <AlertDescription className="whitespace-pre-wrap">{status}</AlertDescription>
          </Alert>
        )}
        
        {/* Test Buttons */}
        <div className="space-y-2">
          <h3 className="font-medium">Run Tests</h3>
          <div className="grid grid-cols-2 gap-2">
            <Button 
              onClick={testSupabaseAuth}
              disabled={loading || !diagnostics.infoValues?.isConfigured}
              variant="outline"
            >
              {loading ? 'Testing...' : 'Test Auth'}
            </Button>
            
            <Button 
              onClick={testEdgeFunctionHealth}
              disabled={loading || !diagnostics.infoValues?.isConfigured}
              variant="outline"
            >
              {loading ? 'Testing...' : 'Test Edge Function'}
            </Button>
          </div>
        </div>

        {/* Setup Instructions */}
        {!diagnostics.infoValues?.isConfigured ? (
          <Alert>
            <AlertDescription>
              <strong>Not Configured:</strong> To enable database features, create a <code>.env</code> file and update <code>/utils/supabase/info.tsx</code>. See <code>SETUP.md</code> for details.
            </AlertDescription>
          </Alert>
        ) : (
          <Alert className="bg-blue-50 border-blue-200">
            <AlertDescription>
              <strong>✅ Supabase Configured!</strong>
              <br />
              <br />
              Your Supabase project is connected. To enable full backend functionality:
              <br />
              <br />
              1. Install Supabase CLI: <code className="bg-white px-2 py-1 rounded">npm install -g supabase</code>
              <br />
              2. Deploy Edge Functions: <code className="bg-white px-2 py-1 rounded">supabase functions deploy make-server-527817d3</code>
              <br />
              <br />
              See <code>DATABASE_STATUS.md</code> and <code>SETUP.md</code> for detailed instructions.
            </AlertDescription>
          </Alert>
        )}
      </CardContent>
    </Card>
  );
}