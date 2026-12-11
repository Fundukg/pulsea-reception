export type Plan = {
  id: number;
  title: string;
  visits: number | null;
  days: number;
  price: number;
};

export type Membership = {
  planId: number;
  endDate: string;
  visitsLeft: number | null;
};

export type Client = {
  id: number;
  name: string;
  phone: string;
  membership: Membership | null;
  visits: string[];
};

export type MembershipStatus = "active" | "expired" | "exhausted" | "none";
