import { plans } from "../data/data";
import type { Client, Membership, MembershipStatus, Plan } from "../types";
import { getTodayIso } from "./date";

const STATUS_LABLES: Record<MembershipStatus, string> = {
  active: "Активен",
  expired: "Истёк",
  exhausted: "Закончились посещения",
  none: "Нет абонемента",
};

export function getMembershipStatus(
  membership: Membership | null,
  todayIso: string = getTodayIso(),
): MembershipStatus {
  if (!membership) {
    return "none";
  }
  if (membership.endDate < todayIso) {
    return "expired";
  }
  if (membership.visitsLeft !== null && membership.visitsLeft <= 0) {
    return "exhausted";
  }
  return "active";
}
export function getStatusLabel(status: MembershipStatus): string {
  return STATUS_LABLES[status];
}

export function getPlanById(planId: number): Plan | undefined {
  return plans.find((plan) => plan.id === planId);
}
function digitsOnly(value: string): string {
  return value.replace(/\D/g, "");
}
export function filterClients(list: Client[], rawQuery: string): Client[] {
  const query = rawQuery.trim().toLowerCase();
  if (!query) return list;

  const queryDigits = digitsOnly(query);

  return list.filter((client) => {
    const matchName = client.name.toLowerCase().includes(query);
    const matchPawPhone = client.phone.toLowerCase().includes(query);
    const matchPhoneDigits =
      queryDigits.length > 0 && digitsOnly(client.phone);

    return matchName || matchPawPhone || matchPhoneDigits;
  });
}
export function getSortedVisitsDesc(visits: string[]): string[] {
  return visits
    .map((date, index) => ({ date, index }))
    .sort((a, d) => {
      const dateDiff = d.date.localeCompare(a.date);
      return dateDiff !== 0 ? dateDiff : a.index - d.index;
    })
    .map((item) => item.date);
}
