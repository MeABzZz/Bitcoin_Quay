export type EcosystemListingStatus =
  | "pre-alpha"
  | "alpha"
  | "evaluation"
  | "production";

export type EcosystemListing = {
  id: string;
  name: string;
  tagline: string;
  status: EcosystemListingStatus;
  githubUrl?: string;
  websiteUrl?: string;
  docsUrl?: string;
  license: string;
  quayFit: string;
  note?: string;
};

/** Curated repos and sites that interoperate with Quay — not the integration allowlist. */
export const ECOSYSTEM_LISTINGS: readonly EcosystemListing[] = [
  {
    id: "anti-fraud-circle",
    name: "Anti-Fraud Circle",
    tagline:
      "Opt-in coordination when registered coins are swept — separate processes, Core-compatible RPC, evidence exports. Not insurance.",
    status: "pre-alpha",
    githubUrl: "https://github.com/gilrobertsiii/anti-fraud-circle",
    docsUrl:
      "https://github.com/gilbertrobertsiii/anti-fraud-circle/blob/main/docs/TESTING.md",
    license: "MIT OR Apache-2.0",
    quayFit:
      "Runs beside the node (like blvm-payment). Future Quay connector profile; regtest/signet only today.",
    note:
      "Enable GitHub Pages on the repo if you want a dedicated docs URL on this card.",
  },
] as const;