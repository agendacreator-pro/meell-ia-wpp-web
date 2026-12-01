import {createFileRoute} from '@tanstack/react-router';
import {Library} from '@/components/meell/library';
import {head} from '@/lib/meell';
import {mediaQuery,productsQuery} from '@/lib/meell-queries';
export const Route=createFileRoute('/_authenticated/biblioteca')({head:()=>head('Biblioteca','Materiais privados para atendimento e vendas da Meell Criativa.'),loader:async({context})=>{await Promise.all([context.queryClient.ensureQueryData(mediaQuery),context.queryClient.ensureQueryData(productsQuery)]);},component:Library});
