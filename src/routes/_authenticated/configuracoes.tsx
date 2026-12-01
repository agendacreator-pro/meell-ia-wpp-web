import {createFileRoute} from '@tanstack/react-router';
import {Settings} from '@/components/meell/settings';
import {head} from '@/lib/meell';
import {preferencesQuery} from '@/lib/meell-queries';
export const Route=createFileRoute('/_authenticated/configuracoes')({head:()=>head('Configurações','Preferências, segurança e humanização do atendimento Meell.'),loader:async({context})=>{await Promise.all([context.queryClient.ensureQueryData(preferencesQuery)]);},component:Settings});
