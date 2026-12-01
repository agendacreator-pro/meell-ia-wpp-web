import {createFileRoute} from '@tanstack/react-router';
import {Products} from '@/components/meell/products';
import {head} from '@/lib/meell';
import {productsQuery} from '@/lib/meell-queries';
export const Route=createFileRoute('/_authenticated/produtos')({head:()=>head('Produtos','Catálogo real de produtos e condições comerciais da Meell Criativa.'),loader:async({context})=>{await Promise.all([context.queryClient.ensureQueryData(productsQuery)]);},component:Products});
