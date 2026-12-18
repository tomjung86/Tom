import type { Transaction } from "@/lib/commercial/transaction";

export const originalTransaction: Transaction = {
  revenue: 250000,
  acquisition: 120000,
  freight: 8000,
  importCosts: 52000,
};

export const transactionComponents = {
  revenue: {
    label: "Sales revenue",
    color: "#eac5a1",
    explanation:
      "The customer selling price in South Korea.",
    thinking:
      "A pricing disparity creates an opportunity, but the complete transaction determines its commercial viability.",
  },
  acquisition: {
    label: "Vehicle acquisition",
    color: "#788b9b",
    explanation:
      "The purchase price negotiated with a European vehicle supplier.",
    thinking:
      "Established supplier relationships supported sourcing against individual customer specifications rather than speculative inventory acquisition.",
  },
  freight: {
    label: "Freight & insurance",
    color: "#839784",
    explanation:
      "International containerised transport and associated insurance costs.",
    thinking:
      "Logistics formed part of the transaction economics from the outset, rather than being treated as an incidental expense.",
  },
  importCosts: {
    label: "Duties, taxes & clearance",
    color: "#b47e6d",
    explanation:
      "The combined costs associated with importing and clearing the vehicle in South Korea.",
    thinking:
      "The pricing opportunity remained commercially attractive despite substantial import-related costs.",
  },
  contribution: {
    label: "Transaction contribution",
    color: "#eac5a1",
    explanation:
      "Sales revenue less acquisition, freight and import-related costs, before operating expenses.",
    thinking:
      "Transaction contribution and operating profit are distinct. The business also needed to cover its team, office and administrative expenses.",
  },
} as const;
