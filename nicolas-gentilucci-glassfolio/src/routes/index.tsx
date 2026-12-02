import { createFileRoute } from "@tanstack/react-router";
import { Portfolio } from "@/components/portfolio/Portfolio";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Nicolas Gentilucci — Software Creator & Automation Engineer" },
      {
        name: "description",
        content: ".NET backends, multi-agent AI orchestration, automation and cloud.",
      },
    ],
  }),
  component: Portfolio,
});
