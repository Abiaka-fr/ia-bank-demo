import { screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

import { renderWithProviders } from "@/test/render";
import type { Finding, Requirement } from "@/types/api";

import { RequirementsTab } from "./requirements-tab";

vi.mock("@/lib/api/procedures", () => ({
  fetchProcedures: async () => [{ document_id: "PROC-1", title: "Procédure KYC" }],
}));
vi.mock("@/components/providers/session-provider", () => ({
  useSession: () => ({ user: { role: "COMPLIANCE_OFFICER" } }),
}));
vi.mock("@/i18n/navigation", () => ({
  Link: ({ href, children }: { href: string; children: React.ReactNode }) => (
    <a href={href}>{children}</a>
  ),
}));

const requirement = (id: string) =>
  ({
    requirement_id: id,
    source_document_id: "REG-1",
    source_reference: "",
    source_text: `Texte ${id}`,
    normalized_requirement: `Exigence ${id}`,
    domain: ["KYC"],
    language: "FR",
  }) as unknown as Requirement;
const finding = (requirementId: string, procedureId: string | null, assessment = "PARTIAL") =>
  ({
    finding_id: `F-${requirementId}`,
    requirement_id: requirementId,
    procedure_id: procedureId,
    assessment,
    human_status: "PENDING",
  }) as unknown as Finding;

const props = {
  regulationId: "REG-1",
  requirements: ["A", "B", "C"].map(requirement),
  // A : analysée pour PROC-1 · B : pour une autre procédure · C : jamais analysée.
  findings: [
    finding("A", "PROC-1"),
    finding("B", "PROC-2"),
    finding("C", null, "NO_RELEVANT_PROCEDURE"),
  ],
  findingsLoaded: true,
};

describe("RequirementsTab", () => {
  it("procédure choisie : seules les exigences non analysées pour elle, avec le bouton d'analyse", async () => {
    renderWithProviders(<RequirementsTab {...props} procedureId="PROC-1" />);

    expect(await screen.findByText(/Procédure KYC/)).toBeInTheDocument();
    expect(screen.queryByText("Exigence A")).not.toBeInTheDocument();
    expect(screen.getByText("Exigence B")).toBeInTheDocument();
    expect(screen.getByText("Exigence C")).toBeInTheDocument();
    expect(screen.getAllByRole("button", { name: "Analyser l'impact" })).toHaveLength(2);
  });

  it("sans procédure : toutes les exigences, analyse proposée seulement si aucun constat", () => {
    renderWithProviders(<RequirementsTab {...props} />);

    expect(screen.getByText("Exigence A")).toBeInTheDocument();
    expect(screen.getAllByRole("button", { name: "Analyser l'impact" })).toHaveLength(1);
  });
});
