import { createClient } from '@supabase/supabase-js';

const supabaseUrl = "https://qfnqwbxehchmvxtyofno.supabase.co"
const anonKey = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InFmbnF3YnhlaGNobXZ4dHlvZm5vIiwicm9sZSI6InNlcnZpY2Vfcm9sZSIsImlhdCI6MTc3ODc1Mzg5NSwiZXhwIjoyMDk0MzI5ODk1fQ.COX6wK7-f0M-N6ooYKqmBh6gKKU-TLYgEfGNzxyCdQ8"

export const supabase = createClient(supabaseUrl, anonKey);

