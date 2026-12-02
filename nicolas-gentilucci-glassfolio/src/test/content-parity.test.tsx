import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { Portfolio } from "@/components/portfolio/Portfolio";

// jsdom ships neither observer API; framer-motion uses them for viewport reveals
// and scroll measurements. DOM assertions do not depend on them firing.
class ObserverMock {
  disconnect() {}
  observe() {}
  unobserve() {}
  takeRecords() {
    return [];
  }
}

for (const name of ["IntersectionObserver", "ResizeObserver"]) {
  if (!(name in globalThis)) {
    Object.defineProperty(globalThis, name, { value: ObserverMock, configurable: true });
  }
}

// DR-CNS-6 / DR-NFR-6 content-parity contract: titles, target URLs and factual
// claims may be reworded in style but must never drift. Assertions stay on the
// rendered DOM attributes — no network access in tests.

const expertiseTitles = [
  "Backend & .NET Systems",
  "Multi-Agent AI Orchestration",
  "Automation & Scripting",
  "Cloud & DevOps",
];

const projects = [
  {
    title: "OpenCode Orchestrator Kit",
    href: "https://github.com/NicoGenti/opencode-orchestrator-kit",
  },
  { title: "Azure DevOps Smart Backup", href: "https://nicogenti.github.io/Smartbackup/" },
  {
    title: "SharePoint Online Backup Suite",
    href: "https://nicogenti.github.io/SharePointBackup/",
  },
  {
    title: "R Automation & Batch Runtime",
    href: "https://nicogenti.github.io/AutomationRForCentOs7/",
  },
];

const moreWorkHref = "https://github.com/NicoGenti?tab=repositories";

const socialLinks = [
  { label: "GitHub", href: "https://github.com/NicoGenti" },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/nicolas-gentilucci-24019699/" },
  { label: "Twitter", href: "https://twitter.com/NicoGentilucci" },
];

function getExternalLink(href: string) {
  const link = document.querySelector<HTMLAnchorElement>(`a[href="${href}"]`);
  expect(link, `missing external link to ${href}`).not.toBeNull();
  expect(link).toHaveAttribute("target", "_blank");
  expect(link).toHaveAttribute("rel", "noopener noreferrer");
}

describe("Portfolio content parity", () => {
  it("renders the four expertise titles", () => {
    render(<Portfolio />);

    for (const title of expertiseTitles) {
      expect(screen.getByRole("heading", { level: 3, name: title })).toBeInTheDocument();
    }
  });

  it("renders the four projects with their exact target urls", () => {
    render(<Portfolio />);

    for (const project of projects) {
      expect(screen.getByRole("heading", { level: 3, name: project.title })).toBeInTheDocument();
      getExternalLink(project.href);
    }
  });

  it("renders the more open-source work link", () => {
    render(<Portfolio />);

    expect(
      screen.getByRole("heading", { level: 3, name: "More open-source work" }),
    ).toBeInTheDocument();
    getExternalLink(moreWorkHref);
  });

  it("renders the contact block with location, email and social profiles", () => {
    render(<Portfolio />);

    expect(screen.getByText("Ancona, Marche, Italy")).toBeInTheDocument();
    expect(screen.getByText("nicolas.gentilucci@live.it")).toBeInTheDocument();
    expect(document.querySelector('a[href="mailto:nicolas.gentilucci@live.it"]')).not.toBeNull();

    for (const social of socialLinks) {
      const link = screen.getByRole("link", { name: social.label });
      expect(link).toHaveAttribute("href", social.href);
      expect(link).toHaveAttribute("target", "_blank");
      expect(link).toHaveAttribute("rel", "noopener noreferrer");
    }
  });
});
