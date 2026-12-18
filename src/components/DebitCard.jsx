function DebitCard({
  cardNumber = "•••• •••• •••• 6887",
  cardName = "Fast Food!",
  validFrom = "10/24",
  validTo = "10/28",
}) {
  return (
    <div className="cardGroup">
      <svg
        className="cardLogo"
        viewBox="0 0 80 26"
        role="img"
        aria-label="Visa"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <text
          x="0"
          y="21"
          fill="#ffffff"
          fontFamily="Poppins, Arial, sans-serif"
          fontWeight="800"
          fontStyle="italic"
          fontSize="24"
          letterSpacing="1"
        >
          VISA
        </text>
      </svg>

      <div className="card_number">{cardNumber}</div>
      <div className="card_name">{cardName}</div>
      <div className="card_from">{validFrom}</div>
      <div className="card_to">{validTo}</div>
      <div className="card_ring"></div>
    </div>
  );
}

export default DebitCard;