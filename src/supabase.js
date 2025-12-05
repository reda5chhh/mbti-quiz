// src/supabase.js
import { createClient } from '@supabase/supabase-js'

const supabaseUrl = 'https://mouwwtgeivqbldazpwhx.supabase.co'  // from Step C
const supabaseKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Im1vdXd3dGdlaXZxYmxkYXpwd2h4Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjQ4ODUxNzMsImV4cCI6MjA4MDQ2MTE3M30.pJXpPP1HmmDFTm7pPnXMwJVaEWQe8k6VDSDOnxMLENs'     // from Step C

export const supabase = createClient(supabaseUrl, supabaseKey)
