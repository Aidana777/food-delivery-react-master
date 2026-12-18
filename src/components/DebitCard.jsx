function DebitCard({
  cardNumber = "•••• •••• •••• 6887",
  cardName = "Fast Food!",
  validFrom = "10/24",
  validTo = "10/28",
}) {
  return (
    <div className="cardGroup">
      <img
        src="https://firebasestorage.googleapis.com/v0/b/food-delivery-37c59.appspot.com/o/Images%2FVisaLogo.png?alt=media&token=d6cac80d-a066-4388-97c2-9a57acfe4266"
        alt="Visa"
        className="cardLogo"
      />

      <div className="card_number">{cardNumber}</div>
      <div className="card_name">{cardName}</div>
      <div className="card_from">{validFrom}</div>
      <div className="card_to">{validTo}</div>
      <div className="card_ring"></div>
    </div>
  );
}

export default DebitCard;