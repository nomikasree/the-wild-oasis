import { createClient } from "@supabase/supabase-js";

export const supabaseUrl = "https://ejethrpzsgtdkbamlkjg.supabase.co";
const supabaseKey =
  "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImVqZXRocnB6c2d0ZGtiYW1sa2pnIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjE1Njg0ODIsImV4cCI6MjA3NzE0NDQ4Mn0.lhJRLbCGnGErrsgXOkEDO74xMJ1n_a7cUAti_OnCHxU";

const supabase = createClient(supabaseUrl, supabaseKey);

export default supabase;
