import { createClient } from '@supabase/supabase-js';

const supabaseUrl = 'https://raxijhfuysuauwufxdka.supabase.co';
const supabaseKey = 'sb_publishable_zkZ5EfI_rQSErqbFSYpQyA_KtSRsMHR';

export const supabase = createClient(supabaseUrl, supabaseKey);