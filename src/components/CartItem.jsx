import { AddRounded, RemoveRounded } from "@mui/icons-material";
import { useAppState } from "../context";
import { CATEGORY_FALLBACKS } from "../data";

function CartItem({ item }) {
  const { id, itemId, name, imgSrc, quantity, price } = item;
  const { addToCart, removeFromCart } = useAppState();

  const totalPrice = (price * quantity).toFixed(2);

  const handleImageError = (e) => {
    const fallback = CATEGORY_FALLBACKS[itemId];
    if (fallback && e.currentTarget.dataset.fallbackApplied !== "true") {
      e.currentTarget.dataset.fallbackApplied = "true";
      e.currentTarget.src = fallback;
    }
  };

  return (
    <div className="cartItem" id={id}>
      <div className="imgBox">
        <img src={imgSrc} alt={name} onError={handleImageError} />
      </div>
      <div className="itemSection">
        <h2 className="itemName">{name}</h2>
        <div className="itemQuantity">
          <span>x {quantity}</span>
          <div className="quantity">
            <RemoveRounded
              className="itemRemove"
              onClick={() => removeFromCart(item)}
            />
            <AddRounded
              className="itemAdd"
              onClick={() => addToCart(item)}
            />
          </div>
        </div>
      </div>
      <p className="itemPrice">
        <span className="dollarSign">$</span>{" "}
        <span className="itemPriceValue">{totalPrice}</span>
      </p>
    </div>
  );
}

export default CartItem;