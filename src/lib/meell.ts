import type { Json } from '@/integrations/supabase/types';
export type Metrics = { open:number; in_progress:number; closed:number; waiting:number; incoming:number; outgoing:number; sales:number; checkouts:number; conversations:number; interested:number; daily:{day:string;conversations:number}[]; sales_daily:{day:string;sales:number}[] };
export function conversion(sales:number, conversations:number) { return conversations > 0 ? sales / conversations * 100 : null; }
export function confirmedSales(rows:{status:string}[]) { return rows.filter(r=>r.status==='confirmed').length; }
export function sentMessages(rows:{direction:string;delivery_status:string}[]) { return rows.filter(r=>r.direction==='outgoing' && ['sent','delivered','read'].includes(r.delivery_status)).length; }
export function safeUrl(value:string) { if(!value) return true; try { return ['http:','https:'].includes(new URL(value).protocol); } catch { return false; } }
export function configObject(value:Json):Record<string,Json | undefined> { return value && typeof value==='object' && !Array.isArray(value) ? value : {}; }
export function formatDate(date:string|null) { return date ? new Date(date).toLocaleString('pt-BR') : '—'; }
export const statusLabels:Record<string,string> = { new:'Nova',in_progress:'Em atendimento',waiting:'Aguardando resposta',closed:'Finalizada' };
export function head(title:string,description:string) { return {meta:[{title:`${title} · Meell IA - Wpp Web`},{name:'description',content:description},{property:'og:title',content:`${title} · Meell IA - Wpp Web`},{property:'og:description',content:description},{property:'og:type',content:'website'},{name:'twitter:card',content:'summary_large_image'}]}; }
