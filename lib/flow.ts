// Shared types + the canonical x402 JIT-loan flow steps the demo visualizes.

export type StepId =
  | "request"
  | "intercepted_402"
  | "simulating_borrow"
  | "signing_authorization"
  | "borrow_submitted"
  | "facilitator_settle"
  | "request_retried"
  | "data_received";

export interface FlowStep {
  id: StepId;
  actor: "Agent" | "Gateway" | "Vault" | "Facilitator" | "Casper";
  title: string;
  detail: string;
}

export const FLOW: FlowStep[] = [
  {
    id: "request",
    actor: "Agent",
    title: "Agent requests paid data",
    detail: "GET /v/<vault>/market/casper/stats — wallet balance is 0.",
  },
  {
    id: "intercepted_402",
    actor: "Gateway",
    title: "402 Payment Required",
    detail: "Gateway returns an x402 challenge (payment-required header).",
  },
  {
    id: "simulating_borrow",
    actor: "Vault",
    title: "Simulate JIT borrow",
    detail: "Vault.simulate_borrow → required CSPR collateral at 150%.",
  },
  {
    id: "signing_authorization",
    actor: "Agent",
    title: "Sign EIP-712 authorization",
    detail: "Agent signs the casper-eip-712 transfer_with_authorization payload.",
  },
  {
    id: "borrow_submitted",
    actor: "Vault",
    title: "borrow_and_pay",
    detail: "Vault locks collateral and fronts the CEP-18 payment to the merchant.",
  },
  {
    id: "facilitator_settle",
    actor: "Facilitator",
    title: "POST /settle",
    detail: "casper-x402 facilitator submits transfer_with_authorization.",
  },
  {
    id: "request_retried",
    actor: "Casper",
    title: "Settled on Casper",
    detail: "CEP-18 transfer confirmed — deploy hash returned.",
  },
  {
    id: "data_received",
    actor: "Gateway",
    title: "200 OK · data delivered",
    detail: "Gateway proxies the protected origin response to the agent.",
  },
];

export const actorColor: Record<FlowStep["actor"], string> = {
  Agent: "#34d399",
  Gateway: "#60a5fa",
  Vault: "#f59e0b",
  Facilitator: "#a78bfa",
  Casper: "#f43f5e",
};

export interface DemoResult {
  configured: boolean;
  reason?: string;
  error?: string;
  deployHash?: string | null;
  explorerUrl?: string | null;
  data?: Record<string, unknown>;
  events?: StepId[];
}
