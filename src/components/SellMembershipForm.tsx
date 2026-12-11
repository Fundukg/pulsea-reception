import { useState } from "react";
import { plans } from "../data/data";
import { formatPrice } from "../utils/date";

interface SellMembershipFormProps {
  onSell: (planId: number) => void;
}

export function SellMembershipForm({ onSell }: SellMembershipFormProps) {
  const [selectedPlanId, setSelectedPlanId] = useState<number>(
    plans[1]?.id ?? plans[0].id,
  );

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    onSell(selectedPlanId);
  };

  return (
    <form className="sell-form" onSubmit={handleSubmit}>
      <h3 className="card-section__title">Продажа абонемента</h3>

      <div
        className="sell-form__plans"
        role="radiogroup"
        aria-label="Выбор тарифа"
      >
        {plans.map((plan) => {
          const isSelected = plan.id === selectedPlanId;
          const visitsText =
            plan.visits === null ? "Безлимит" : `${plan.visits} зан.`;

          return (
            <label
              key={plan.id}
              className={`plan-option ${isSelected ? "plan-option--selected" : ""}`}
            >
              <input
                type="radio"
                name="plan"
                value={plan.id}
                checked={isSelected}
                onChange={() => setSelectedPlanId(plan.id)}
                className="plan-option__input"
              />
              <div className="plan-option__top">
                <span className="plan-option__title">{plan.title}</span>
                <span className="plan-option__price">
                  {formatPrice(plan.price)}
                </span>
              </div>
              <span className="plan-option__meta">
                {visitsText} · {plan.days} дн.
              </span>
            </label>
          );
        })}
      </div>

      <button type="submit" className="btn btn--secondary">
        Продать
      </button>
    </form>
  );
}
