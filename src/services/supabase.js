import { createClient } from "@supabase/supabase-js";

export const supabaseUrl = "https://agcybczuwpycliyatkcn.supabase.co";
const supabaseKey =
  "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImFnY3liY3p1d3B5Y2xpeWF0a2NuIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjA2NDc2ODcsImV4cCI6MjA3NjIyMzY4N30.4hUBMZXM7tXdxm8mw6wtjTB3iVK-PU_wrQtIDGHOhfw";
const supabase = createClient(supabaseUrl, supabaseKey);

export default supabase;
