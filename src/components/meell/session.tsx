import {createContext,useContext,useEffect,useState,type ReactNode} from 'react';
import type {User} from '@supabase/supabase-js';
import {useQueryClient} from '@tanstack/react-query';
import {useRouter} from '@tanstack/react-router';
import {supabase} from '@/integrations/supabase/client';
const SessionContext=createContext<{user:User|null;admin:boolean;loading:boolean}>({user:null,admin:false,loading:true});
export function SessionProvider({children}:{children:ReactNode}) {
 const [user,setUser]=useState<User|null>(null); const [admin,setAdmin]=useState(false); const [loading,setLoading]=useState(true); const query=useQueryClient(); const router=useRouter();
 useEffect(()=>{ let live=true; async function refresh(){const {data}=await supabase.auth.getUser(); if(!live)return;setUser(data.user); if(data.user){const r=await supabase.rpc('has_role',{_user_id:data.user.id,_role:'admin'});if(live)setAdmin(r.data===true);}else setAdmin(false);if(live)setLoading(false);}
 void refresh(); const {data:{subscription}}=supabase.auth.onAuthStateChange(event=>{if(!['SIGNED_IN','SIGNED_OUT','USER_UPDATED'].includes(event))return; if(event==='SIGNED_OUT')query.clear();else void query.invalidateQueries();void router.invalidate();setTimeout(()=>void refresh(),0);});return()=>{live=false;subscription.unsubscribe();};},[query,router]);
 return <SessionContext.Provider value={{user,admin,loading}}>{children}</SessionContext.Provider>;
}
export const useSession=()=>useContext(SessionContext);
