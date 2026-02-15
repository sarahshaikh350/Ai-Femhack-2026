import { createClient } from "@supabase/supabase-js";

const supabaseUrl = "https://urhllfgjbwwhgvphdput.supabase.co";      
const supabaseKey = "sb_publishable_GSwsWXetCIdAsAV2UNAd5Q_AclGxGo9"; 

export const supabase = createClient(supabaseUrl, supabaseKey);
