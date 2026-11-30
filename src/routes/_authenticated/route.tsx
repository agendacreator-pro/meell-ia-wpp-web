import {createFileRoute,Outlet,redirect} from '@tanstack/react-router';
import {supabase} from '@/integrations/supabase/client';
export const Route=createFileRoute('/_authenticated')({ssr:false,beforeLoad:async()=>{const {data}=await supabase.auth.getUser();if(!data.user)throw redirect({to:'/auth'});const r=await supabase.rpc('has_role',{_user_id:data.user.id,_role:'admin'});if(!r.data)throw redirect({to:'/auth'});},component:()=> <Outlet/>});
