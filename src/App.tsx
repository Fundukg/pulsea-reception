import { useMemo, useState } from "react";
import { ClientCard } from "./components/ClientCard";
import { ClientList } from "./components/ClientList";
import { useClients } from "./hooks/useClients";
import { filterClients } from "./utils/membership";

export function App() {
  const { clients, checkInClient, sellMembership, resetClients } =
    useClients();
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedClientId, setSelectedClientId] = useState<number | null>(
    null,
  );

  const filteredClients = useMemo(
    () => filterClients(clients, searchQuery),
    [clients, searchQuery],
  );

  const selectedClient = useMemo(
    () => clients.find((client) => client.id === selectedClientId) ?? null,
    [clients, selectedClientId],
  );

  const handleReset = () => {
    resetClients();
    setSearchQuery("");
  };

  return (
    <div className="app">
      <header className="topbar">
        <div className="topbar__inner">
          <div className="topbar__brand">
            <span className="topbar__logo">Pulsea</span>
            <span className="topbar__subtitle">Ресепшен</span>
          </div>

          <button
            type="button"
            className="topbar__reset"
            onClick={handleReset}
            title="Вернуть исходные тестовые данные"
          >
            Сбросить данные
          </button>
        </div>
      </header>

      <main
        className={`workspace ${selectedClient ? "workspace--detail-open" : ""}`}
      >
        <div className="workspace__sidebar">
          <ClientList
            clients={filteredClients}
            selectedClientId={selectedClientId}
            searchQuery={searchQuery}
            onSearchChange={setSearchQuery}
            onSelectClient={setSelectedClientId}
          />
        </div>

        <div className="workspace__content">
          {selectedClient ? (
            <ClientCard
              client={selectedClient}
              onCheckIn={checkInClient}
              onSellMembership={sellMembership}
              onBackMobile={() => setSelectedClientId(null)}
            />
          ) : (
            <div className="empty-state">
              <p>Выберите клиента из списка слева, чтобы открыть карточку</p>
            </div>
          )}
        </div>
      </main>
    </div>
  );
}

export default App;
