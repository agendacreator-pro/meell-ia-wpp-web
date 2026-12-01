import {createFileRoute} from '@tanstack/react-router';
import {Dashboard} from '@/components/meell/dashboard';
import {head} from '@/lib/meell';
export const Route=createFileRoute('/_authenticated/dashboard')({head:()=>head('Dashboard','Visão geral do atendimento e das vendas da Meell Criativa.'),component:Dashboard});
