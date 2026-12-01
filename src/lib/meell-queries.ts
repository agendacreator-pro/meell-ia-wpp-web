import {queryOptions} from '@tanstack/react-query';
import {supabase} from '@/integrations/supabase/client';
export const productsQuery=queryOptions({queryKey:['products'],queryFn:async()=>{const r=await supabase.from('products').select('*').order('created_at',{ascending:false}).limit(100);if(r.error)throw r.error;return r.data;}});
export const mediaQuery=queryOptions({queryKey:['media'],queryFn:async()=>{const r=await supabase.from('media_items').select('*').order('created_at',{ascending:false}).limit(100);if(r.error)throw r.error;return r.data;}});
export const agentQuery=queryOptions({queryKey:['agent'],queryFn:async()=>{const r=await supabase.from('agent_settings').select('*').eq('id',1).single();if(r.error)throw r.error;return r.data;}});
export const versionsQuery=queryOptions({queryKey:['versions'],queryFn:async()=>{const r=await supabase.from('prompt_versions').select('*').order('created_at',{ascending:false}).limit(50);if(r.error)throw r.error;return r.data;}});
export const connectionQuery=queryOptions({queryKey:['connection'],queryFn:async()=>{const r=await supabase.from('connection_state').select('*').eq('id',1).single();if(r.error)throw r.error;return r.data;}});
export const eventsQuery=queryOptions({queryKey:['events'],queryFn:async()=>{const r=await supabase.from('connection_events').select('*').order('created_at',{ascending:false}).limit(100);if(r.error)throw r.error;return r.data;}});
export const conversationsQuery=queryOptions({queryKey:['conversations'],queryFn:async()=>{const r=await supabase.from('conversations').select('*, contacts(*)').order('last_interaction_at',{ascending:false}).limit(100);if(r.error)throw r.error;return r.data;}});
export const preferencesQuery=queryOptions({queryKey:['preferences'],queryFn:async()=>{const r=await supabase.from('preferences').select('*').limit(1).maybeSingle();if(r.error)throw r.error;return r.data;}});
export async function uploadFile(file:File) {const path=`${crypto.randomUUID()}/${file.name.replace(/[^a-zA-Z0-9._-]/g,'_')}`;const r=await supabase.storage.from('meell-library').upload(path,file);if(r.error)throw r.error;return path;}
export async function openFile(path:string) {const r=await supabase.storage.from('meell-library').createSignedUrl(path,120);if(r.error)throw r.error;return r.data.signedUrl;}
