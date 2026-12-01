import {createFileRoute} from '@tanstack/react-router';
import {Health} from '@/components/meell/connection';
import {head} from '@/lib/meell';
import {connectionQuery,eventsQuery} from '@/lib/meell-queries';
export const Route=createFileRoute('/_authenticated/saude')({head:()=>head('Saúde do WhatsApp','Histórico de eventos e monitoramento da conexão WhatsApp.'),loader:async({context})=>{await Promise.all([context.queryClient.ensureQueryData(connectionQuery),context.queryClient.ensureQueryData(eventsQuery)]);},component:Health});
