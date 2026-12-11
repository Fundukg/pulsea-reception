import type { Client } from "../types";
import { formatDateRu } from "../utils/date";
import { FaArrowLeftLong } from "react-icons/fa6";
import {
  getMembershipStatus,
  getPlanById,
  getSortedVisitsDesc,
  getStatusLabel,
} from "../utils/membership";
import { SellMembershipForm } from "./SellMembershipForm";

interface ClientCardProps {
  client: Client;
  onCheckIn: (clientId: number) => void;
  onSellMembership: (clientId: number, planId: number) => void;
  onBackMobile: () => void;
}

export function ClientCard({
  client,
  onCheckIn,
  onSellMembership,
  onBackMobile,
}: ClientCardProps) {
  const status = getMembershipStatus(client.membership);
  const isActive = status === "active";
  const plan = client.membership
    ? getPlanById(client.membership.planId)
    : undefined;
  const sortedVisits = getSortedVisitsDesc(client.visits);

  const visitsLeftText =
    client.membership === null
      ? "—"
      : client.membership.visitsLeft === null
        ? "Безлимит"
        : String(client.membership.visitsLeft);

  return (
    <section
      className="client-card"
      aria-label={`Карточка клиента ${client.name}`}
    >
      <button
        type="button"
        className="client-card__back"
        onClick={onBackMobile}
      >
        <FaArrowLeftLong />
      </button>

      <header className="client-card__header">
        <div>
          <h2 className="client-card__name">{client.name}</h2>
          <p className="client-card__phone">{client.phone}</p>
        </div>
        <span className={`status-badge status-badge--${status}`}>
          {getStatusLabel(status)}
        </span>
      </header>

      <div className="card-section">
        <h3 className="card-section__title">Абонемент</h3>

        {client.membership ? (
          <dl className="membership-info">
            <div className="membership-info__row">
              <dt>Тариф</dt>
              <dd>
                {plan ? plan.title : `Тариф #${client.membership.planId}`}
              </dd>
            </div>
            <div className="membership-info__row">
              <dt>Действует до</dt>
              <dd>{formatDateRu(client.membership.endDate)}</dd>
            </div>
            <div className="membership-info__row">
              <dt>Остаток занятий</dt>
              <dd>{visitsLeftText}</dd>
            </div>
          </dl>
        ) : (
          <p className="muted-text">У клиента нет оформленного абонемента.</p>
        )}

        <div className="checkin-action">
          <button
            type="button"
            className="btn btn--primary"
            disabled={!isActive}
            onClick={() => onCheckIn(client.id)}
          >
            Отметить посещение
          </button>

          {!isActive && (
            <span className="checkin-action__hint">
              Нет активного абонемента
            </span>
          )}
        </div>
      </div>

      {!isActive && (
        <div className="card-section">
          <SellMembershipForm
            onSell={(planId) => onSellMembership(client.id, planId)}
          />
        </div>
      )}

      <div className="card-section">
        <h3 className="card-section__title">
          История посещений ({sortedVisits.length})
        </h3>

        {sortedVisits.length === 0 ? (
          <p className="muted-text">Посещений пока нет</p>
        ) : (
          <ul className="visits-list">
            {sortedVisits.map((date, idx) => (
              <li key={`${date}-${idx}`} className="visits-list__item">
                <span>{formatDateRu(date)}</span>
              </li>
            ))}
          </ul>
        )}
      </div>
    </section>
  );
}
