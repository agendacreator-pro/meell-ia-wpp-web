import {createFileRoute} from '@tanstack/react-router';
import {Conversations} from '@/components/meell/conversations';
import {head} from '@/lib/meell';
import {conversationsQuery,connectionQuery} from '@/lib/meell-queries';
export const Route=createFileRoute('/_authenticated/conversas')({head:()=>head('Conversas','Central de atendimento e histórico das conversas da Meell Criativa.'),loader:async({context})=>{await Promise.all([context.queryClient.ensureQueryData(conversationsQuery),context.queryClient.ensureQueryData(connectionQuery)]);},component:Conversations});
