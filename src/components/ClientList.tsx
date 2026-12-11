import type { Client } from "../types";
import { getMembershipStatus, getStatusLabel } from "../utils/membership";

interface ClientListProps {
  clients: Client[];
  selectedClientId: number | null;
  searchQuery: string;
  onSearchChange: (value: string) => void;
  onSelectClient: (clientId: number) => void;
}

export function ClientList({
  clients,
  selectedClientId,
  searchQuery,
  onSearchChange,
  onSelectClient,
}: ClientListProps) {
  return (
    <section className="client-list" aria-label="Список клиентов">
      <div className="client-list__search-wrap">
        <input
          type="search"
          className="client-list__search"
          placeholder="Поиск по имени или телефону..."
          value={searchQuery}
          onChange={(e) => onSearchChange(e.target.value)}
          aria-label="Поиск клиента по имени или телефону"
        />
      </div>

      {clients.length === 0 ? (
        <div className="client-list__empty">Клиенты не найдены</div>
      ) : (
        <ul className="client-list__items">
          {clients.map((client) => {
            const status = getMembershipStatus(client.membership);
            const isSelected = client.id === selectedClientId;

            return (
              <li key={client.id}>
                <button
                  type="button"
                  className={`client-item ${isSelected ? "client-item--selected" : ""}`}
                  onClick={() => onSelectClient(client.id)}
                >
                  <div className="client-item__main">
                    <span className="client-item__name">{client.name}</span>
                    <span className="client-item__phone">{client.phone}</span>
                  </div>
                  <span className={`status-badge status-badge--${status}`}>
                    {getStatusLabel(status)}
                  </span>
                </button>
              </li>
            );
          })}
        </ul>
      )}
    </section>
  );
}
