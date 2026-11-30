import { createFileRoute } from "@tanstack/react-router";
import logo from "@/assets/meell-ia-logo.png.asset.json";

export const Route = createFileRoute("/")({
  head: () => ({ meta: [{ title: "Meell IA Wpp Web" }] }),
  component: Index,
});

function Index() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-background p-6">
      <img src={logo.url} alt="Meell IA Wpp Web" className="w-full max-w-3xl rounded-2xl" />
    </div>
  );
}
