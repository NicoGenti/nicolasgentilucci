import { createFileRoute } from "@tanstack/react-router";
import { Portfolio } from "@/components/portfolio/Portfolio";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Nicolas Gentilucci — Software Creator & Automation Engineer" },
      {
        name: "description",
        content: "Backend .NET, orchestrazione AI multi-agente, automazione e cloud.",
      },
    ],
  }),
  component: Portfolio,
});
