import { createServerFn } from '@tanstack/react-start';
import { requireSupabaseAuth } from '@/integrations/supabase/auth-middleware';
import { z } from 'zod';
import type { Metrics } from './meell';
export const getMetrics = createServerFn({method:'POST'}).middleware([requireSupabaseAuth]).inputValidator(z.object({since:z.string().datetime()})).handler(async({data,context})=>{
 const role=await context.supabase.rpc('has_role',{_user_id:context.userId,_role:'admin'});
 if(role.error || !role.data) throw new Error('Acesso restrito à Meell Criativa.');
 const result=await context.supabase.rpc('dashboard_metrics',{_since:data.since});
 if(result.error) throw new Error('Não foi possível carregar os indicadores.');
 return result.data as unknown as Metrics;
});
