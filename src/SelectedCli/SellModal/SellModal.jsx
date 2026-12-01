import "./sellModal.css"
import { useEffect, useState } from "react";
// import { plans } from "../../data";

export default function SellModal(props) {
  const [selectedPlanID, setSelectedPlanID] = useState(null);

  useEffect(() => {
    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        props.onClose();
      }
    };

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [props.onClose])

  return <div className="sell-modal" onClick={props.onClose}>
    <div className="sell-modal__wrapper"
      onClick={(event) => event.stopPropagation()}>
      <ul className="sell-modal__list">
        {
          props.plans.map(e => {
            return <li className="sell-modal__item" key={e.id}>
              <div className="sell-modal__info">
                <h4 className="sell-modal__plan-title">Название: {e.title}</h4>
                <p className="sell-modal__text sell-modal__visits">Число визитов: {e.visits === null ? "Безлимит" : e.visits}</p>
                <p className="sell-modal__text sell-modal__days">Срок действия: {e.days}</p>
                <p className="sell-modal__text sell-modal__price">Цена: {e.price}</p>
              </div>
              <button 
                className="sell-modal__btn"
                onClick={() => {
                  props.onSellMemberShip(props.clientID, e.id); 
                  props.onClose();
                }}
                >
                Продать
              </button>
              
            </li>
          })
        }
      </ul>
    </div>
  </div>
}