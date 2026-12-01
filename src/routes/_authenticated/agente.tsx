import {createFileRoute} from '@tanstack/react-router';
import {Agent} from '@/components/meell/agent';
import {head} from '@/lib/meell';
import {agentQuery,versionsQuery} from '@/lib/meell-queries';
export const Route=createFileRoute('/_authenticated/agente')({head:()=>head('Agente de IA','Instruções, personalidade e versões do agente da Meell Criativa.'),loader:async({context})=>{await Promise.all([context.queryClient.ensureQueryData(agentQuery),context.queryClient.ensureQueryData(versionsQuery)]);},component:Agent});
