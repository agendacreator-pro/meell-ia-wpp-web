import {createFileRoute} from '@tanstack/react-router';
import {Connection} from '@/components/meell/connection';
import {head} from '@/lib/meell';
import {connectionQuery} from '@/lib/meell-queries';
export const Route=createFileRoute('/_authenticated/conectar-whatsapp')({head:()=>head('Conectar WhatsApp','Status e preparação da conexão WhatsApp Web da Meell Criativa.'),loader:async({context})=>{await Promise.all([context.queryClient.ensureQueryData(connectionQuery)]);},component:Connection});
