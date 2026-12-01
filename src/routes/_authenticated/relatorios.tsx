import {createFileRoute} from '@tanstack/react-router';
import {Dashboard} from '@/components/meell/dashboard';
import {head} from '@/lib/meell';
export const Route=createFileRoute('/_authenticated/relatorios')({head:()=>head('Relatórios','Relatórios reais de atendimento, mensagens e vendas confirmadas.'),component:()=> <Dashboard reports/>});
