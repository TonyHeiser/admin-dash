import "./selectedCli.css"

export default function SelectedCli(props) {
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

    <div className="selected-cli__actions">
      <button className="selected-cli__button check-btn" onClick={props.onCheckIn} disabled={!membership || status !== "Активен"}>Отметить посещение</button>
      <button className="selected-cli__button sell-btn">Продать</button>
    </div>
  </div>
}