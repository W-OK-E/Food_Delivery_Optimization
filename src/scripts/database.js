import { createClient } from '@supabase/supabase-js';

const supabase = createClient(
  'https://podsvzbxqsbmvdbnyvqy.supabase.co',
  'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InBvZHN2emJ4cXNibXZkYm55dnF5Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTg2MDI0NzYsImV4cCI6MjA3NDE3ODQ3Nn0.2gUriKVTiE3t3F5AhqwPA5xGQBUfgexd93biQj8owHk'
);

// This will work RIGHT NOW
const { data, error } = await supabase.auth.getSession();
console.log(data); // Should show session info or null