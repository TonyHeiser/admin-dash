import "./card-style.css"

export default function ClientItem(props) {
  return <div className="client-item">
    <button className="client-item__btn" onClick={props.onSelect}>
      <h3 className="client-item__name">{props.name}</h3>
      <p className="client-item__phone">{props.phone}</p>
    </button>
  </div>
}