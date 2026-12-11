import { useCallback, useEffect, useState } from "react";
import { clients as initialClients, plans } from "../data/data";
import type { Client } from "../types";
import { addDaysIso, getTodayIso } from "../utils/date";
import { getMembershipStatus } from "../utils/membership";

const STORAGE_KEY = "pulsea_reception_clients_v1";

function loadInitialClients(): Client[] {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (!saved) return initialClients;

    const parsed: unknown = JSON.parse(saved);
    if (Array.isArray(parsed)) {
      return parsed as Client[];
    }
  } catch {
    // Если данные в localStorage повреждены, возвращаем моки
  }

  return initialClients;
}

export function useClients() {
  const [clients, setClients] = useState<Client[]>(loadInitialClients);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(clients));
    } catch {
      // Игнорируем переполнение или ограничения приватного режима
    }
  }, [clients]);

  const checkInClient = useCallback((clientId: number) => {
    const today = getTodayIso();

    setClients((prev) =>
      prev.map((client) => {
        if (client.id !== clientId) return client;

        const status = getMembershipStatus(client.membership, today);
        if (status !== "active" || !client.membership) return client;

        const nextVisitsLeft =
          client.membership.visitsLeft === null
            ? null
            : Math.max(0, client.membership.visitsLeft - 1);

        return {
          ...client,
          membership: {
            ...client.membership,
            visitsLeft: nextVisitsLeft,
          },
          visits: [...client.visits, today],
        };
      }),
    );
  }, []);

  const sellMembership = useCallback((clientId: number, planId: number) => {
    const plan = plans.find((item) => item.id === planId);
    if (!plan) return;

    const today = getTodayIso();

    setClients((prev) =>
      prev.map((client) => {
        if (client.id !== clientId) return client;

        const status = getMembershipStatus(client.membership, today);
        if (status === "active") return client;

        return {
          ...client,
          membership: {
            planId: plan.id,
            endDate: addDaysIso(today, plan.days),
            visitsLeft: plan.visits,
          },
        };
      }),
    );
  }, []);

  const resetClients = useCallback(() => {
    localStorage.removeItem(STORAGE_KEY);
    setClients(initialClients);
  }, []);

  return {
    clients,
    checkInClient,
    sellMembership,
    resetClients,
  };
}
