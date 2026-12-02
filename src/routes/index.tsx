import { createFileRoute } from "@tanstack/react-router";
import { Dashboard } from '@/components/meell/dashboard';
import { head } from '@/lib/meell';

export const Route = createFileRoute("/")({
  head: () => head('Visão geral', 'Central de atendimento e vendas inteligentes da Meell Criativa.'),
  component: Index,
});

function Index() {
  return <Dashboard />;
}
