import { createClient } from "@supabase/supabase-js";

const supabaseUrl = "https://ddsgqatsvhpkssrnpuvw.supabase.co";
const supabaseAnonKey = "sb_publishable_oQA7R8IIt3pVTViYjj1bfQ_uGWScNpg";

export const supabase = createClient(supabaseUrl, supabaseAnonKey);
