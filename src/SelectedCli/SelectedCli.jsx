import { useState } from "react";
import "./selectedCli.css";
import SellModal from "./SellModal/SellModal";

export default function SelectedCli(props) {
  const [isSelling, setIsSelling] = useState(false);

  let plan;
  let status;
  let normalOutput;

  const membership = props.client.membership;
  const visitHistory = [...props.client.visits].sort((a, b) => b.localeCompare(a));

  if (membership) {
    plan = props.plans.find(p => p.id === membership.planId);

    status = new Date(membership.endDate) < new Date()
      ? "Истёк" 
      : membership.visitsLeft === 0 
        ? "Занятия закончились" 
        : "Активен";

    const formatDateTime = (props.client.membership.endDate).split("-");
    const months = ["января", "февраля", "марта", "апреля", "мая", "июня", "июля", "августа", "сентября", "октября", "ноября", "декабря"]
    normalOutput = `${formatDateTime[2]} ${months[formatDateTime[1] - 1]}, ${formatDateTime[0]}`;
  }
  
  return <div className="selected-cli">
    <div className="selected-cli__info">
      <button className="go-back__btn" onClick={props.onBack}>Назад</button>
      <h3 className="selected-cli__name">{props.client.name}</h3>
      { 
        !membership ? (
          <p>Нет абонемента</p>
        ) : (
          <>
            <h4 className="selected-cli__plan-title">Название тарифа: {plan.title}</h4>
            <p className="selected-cli__text end-date">Дата окончания: {normalOutput}</p>
            <p className="selected-cli__text">Статус: {status}</p>
            <p className="selected-cli__text visits-left">Остаток занятий: {props.client.membership.visitsLeft === null ? "Безлимит" : props.client.membership.visitsLeft}</p>
            <ul className="selected-cli__visit-history">
              {
                visitHistory.map((e, index) => {
                  return <li className="selected-cli__visit-history-el" key={`${e} - ${index}`}>{e}</li>
                })
              }
            </ul>
          </>
        )
      }
    </div>

    <div className="selected-cli__actions">
      <button 
        className="selected-cli__button check-btn" onClick={props.onCheckIn} 
        disabled={!membership || status !== "Активен"}>
        Отметить посещение
      </button>
      <button 
        className="selected-cli__button sell-btn"
        disabled={membership && status === "Активен"}
        onClick={() => setIsSelling(true)}>
        Продать
      </button>
    </div>
    {isSelling && <SellModal 
      onClose={() => setIsSelling(false)}
      clientID={props.client.id}
      plans={props.plans}
      onSellMemberShip={props.onSellMemberShip}
      />}
  </div>
}